// Read-only integration with the Markdown session stores in Study Dashboard
// and Work Dashboard. This code is appended to the distributed v1.0.0 bundle.
const pdSources = {
  study: { id: "study-dashboard", name: "Study Dashboard", folder: "Study Logs" },
  work: { id: "work-dashboard", name: "Work Dashboard", folder: "Work Logs" }
};
const pdModes = { manual: "Manual", study: "Study Dashboard", work: "Work Dashboard", both: "Study + Work dashboards" };
function pdModeFor(day, changes) {
  let mode = "manual";
  if (Array.isArray(changes)) for (const entry of changes) {
    if (entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.day) && entry.day <= day && Object.hasOwnProperty.call(pdModes, entry.mode)) mode = entry.mode;
  }
  return mode;
}
function pdActiveSources(mode) {
  return mode === "both" ? ["study", "work"] : mode === "study" || mode === "work" ? [mode] : [];
}
function pdSessionStamp(value) {
  if (value instanceof Date) return Number.isFinite(value.getTime()) ? value : null;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?$/.test(value)) return null;
  const stamp = new Date(value.replace(" ", "T"));
  return Number.isFinite(stamp.getTime()) ? stamp : null;
}
function pdClosedSession(frontmatter) {
  if (!frontmatter || !frontmatter.dashboard || !Number.isInteger(+frontmatter.session) || +frontmatter.session < 1 || frontmatter.work_task === true) return null;
  const start = pdSessionStamp(frontmatter.start), end = pdSessionStamp(frontmatter.end);
  return start && end && +end > +start ? { day: w(start), from: +start, to: +end } : null;
}
function pdDistinctMinutes(intervals) {
  let total = 0, end = -Infinity;
  for (const {from, to} of [...intervals].sort((a,b) => a.from-b.from || a.to-b.to)) {
    if (to > end) {
      total += to - Math.max(from, end);
      end = to;
    }
  }
  return Math.round(total / 60000);
}
class PDTimeIntegration {
  constructor(plugin) {
    this.plugin = plugin;
  }
  selection(dashboard, day) {
    return pdModeFor(day, this.plugin.settings.productivity[dashboard]?.productiveSourceChanges);
  }
  async choose(dashboard, day, mode) {
    if (!Object.hasOwnProperty.call(pdModes, mode) || day !== w(new Date)) { this.plugin.refresh(); return; }
    const data = this.plugin.getProd(dashboard);
    data.productiveSourceChanges = [
      ...(Array.isArray(data.productiveSourceChanges) ? data.productiveSourceChanges : []).filter(entry => entry?.day && entry.day !== day),
      {day, mode}
    ].sort((a,b) => a.day.localeCompare(b.day));
    try { await this.plugin.saveSettings(); }
    catch (error) { new P.Notice("Couldn't save the productive time source."); console.error(error); }
    this.plugin.refresh();
  }
  source(key) {
    const source = pdSources[key];
    const manager = this.plugin.app.plugins;
    const active = manager?.getPlugin?.(source.id) || manager?.plugins?.[source.id];
    const root = active?.settings?.rootFolder;
    return {
      ...source,
      enabled: Boolean(active),
      installed: Boolean(active || manager?.manifests?.[source.id]),
      prefix: active?.settings ? P.normalizePath(typeof root === "string" && root.trim() ? root : source.folder) + "/" : ""
    };
  }
  // Cache parsed data until Obsidian reports a changed or moved session, or
  // until the selected plugins are enabled, disabled or change their folders.
  invalidate(path) {
    if (path && !this.cache?.sources.some(s => s.prefix && path.startsWith(s.prefix)) &&
      !Object.keys(pdSources).some(k => {
        const source = this.source(k);
        return source.prefix && path.startsWith(source.prefix);
      })) return;
    this.cache = null;
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => this.plugin.refresh(), 80);
  }
  dispose() { clearTimeout(this.refreshTimer); }
  snapshot() {
    const sources = Object.entries(pdSources).map(([key]) => ({key, ...this.source(key)}));
    const signature = JSON.stringify(sources);
    if (this.cache?.signature === signature) return this.cache;
    const maps = {study: new Map(), work: new Map()};
    if (sources.some(s => s.prefix)) for (const file of this.plugin.app.vault.getMarkdownFiles()) {
      const matching = sources.filter(s => s.prefix && file.path.startsWith(s.prefix) &&
        file.path.slice(s.prefix.length).split("/").length === 2);
      if (!matching.length) continue;
      const fm = this.plugin.app.metadataCache.getFileCache(file)?.frontmatter;
      const session = pdClosedSession(fm);
      if (!session) continue;
      // A session's containing dashboard folder and YAML dashboard ID agree.
      for (const s of matching) {
        if (file.path.slice(s.prefix.length).split("/")[0] !== fm.dashboard) continue;
        // Disambiguate the standard schemas if users configure the same root.
        if (s.key === "study" && Object.hasOwnProperty.call(fm,"project")) continue;
        if (s.key === "work" && !Object.hasOwnProperty.call(fm,"project")) continue;
        const map = maps[s.key];
        if (!map.has(session.day)) map.set(session.day, []);
        map.get(session.day).push(session);
      }
    }
    return this.cache = {signature, sources, maps};
  }
  read(day, mode) {
    const keys = pdActiveSources(mode);
    if (!keys.length) return {minutes:null, missing:[], ready:true};
    const { sources, maps } = this.snapshot();
    const chosen = sources.filter(s => keys.includes(s.key));
    const missing = chosen.filter(s => !s.enabled);
    const ready = !missing.length && chosen.every(s => s.prefix);
    const minutes = ready ? pdDistinctMinutes(keys.flatMap(k => maps[k].get(day) || [])) : null;
    return {minutes, missing, ready};
  }
  project(dashboard, record) {
    const mode = this.selection(dashboard, record.date);
    if (mode === "manual" || record.dayType !== "work") return record;
    return {...record, productiveMin: this.read(record.date, mode).minutes};
  }
  renderPicker(parent, dashboard, day, mode, editable=true) {
    const field = parent.createDiv("pd-field");
    const label = field.createEl("label", {text:"Productive time source",cls:"pd-field-head"});
    if(!editable){label.createSpan({cls:"pd-muted",text:pdModes[mode]+" · Source changes apply from today"});return field}
    const select = label.createEl("select", {cls:"pd-input","attr":{"aria-label":"Productive time source"}});
    for (const [value,text] of Object.entries(pdModes)) select.createEl("option", {text, attr:{value}});
    select.value = mode;
    select.addEventListener("change", () => void this.choose(dashboard, day, select.value));
    return field;
  }
  renderValue(field, day, mode) {
    const state = this.read(day, mode);
    field.createDiv({cls:"pd-input",text:state.minutes === null ? "Unavailable" : x(state.minutes),attr:{"aria-label":"Automatic productive time"}});
    const detail = field.createDiv({cls:"pd-muted",text:state.ready ? "Completed sessions only." :
      state.missing.length ? "Enable the selected source to show productive time." : "Waiting for the selected source…"});
    for (const source of state.missing) {
      const line = detail.createDiv();
      if (source.installed) line.createSpan({text:"Enable " + source.name + " in Community plugins."});
      else line.createEl("a", {text:"Install " + source.name,attr:{
        href:"https://github.com/tanishdt/" + source.id,
        target:"_blank", rel:"noopener noreferrer"
      }});
    }
  }
}
