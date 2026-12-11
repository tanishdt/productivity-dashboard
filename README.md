# Productivity Dashboard for Obsidian

A daily productivity dashboard inside your vault. Log when you wake up and go to sleep, choose a day type, and see how your productive hours compare with the time you had available.

- **Daily view:** See the day's available productive hours and a color-coded verdict.
- **Streaks and history:** Track consecutive good days and search past entries by date, day type, verdict, or note.
- **Multiple layouts:** Create a full dashboard in a note or use the plugin's commands to split it into individual blocks.

## Install with BRAT (recommended)

1. Install and enable [BRAT](https://github.com/TfTHacker/obsidian42-brat) in Obsidian's **Community plugins**.
2. Run **BRAT: Add a beta plugin for testing** and enter `tanishdt/productivity-dashboard`.
3. Choose the latest release, then enable **Productivity Dashboard**.

## Manual installation

Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/tanishdt/productivity-dashboard/releases/latest). Place all three in `.obsidian/plugins/productivity-dashboard/` in your vault, reload Obsidian, and enable the plugin. Requires Obsidian 1.4.0 or newer.

## Get started

Run **Create productivity dashboard** from the command palette. Use **Log wake-up time now** and **Log sleep time now** to record your day. Open the dashboard to review your hours, verdict, and history.

## Open a different day

Use **Previous day**, **Today**, and **Next day** beside the date to review or edit a day directly in the main card. The live clock is shown only for today. Panels and exports show records through the selected date. If your note uses separate Productivity Dashboard blocks, those blocks follow the same date.

The time-source selector changes the dashboard's preference from today onward; older days use the setting already effective for their date. The wake-up and sleep commands still log the real current day.

## Choose where productive time comes from

On the **Today** card, choose **Productive time source**:

- **Manual** (default): enter the time yourself as before.
- **Study Dashboard** or **Work Dashboard**: count completed sessions in that plugin, across its dashboards in this vault.
- **Study + Work dashboards**: count both. Overlapping sessions count once.

Selections are per Productivity Dashboard and apply from the local date you make the change. Switching modes does not modify your manual entries or earlier dates. Past automatic days continue to reflect their selected session logs; if a source is disabled or removed, its totals are unavailable, not zero. No notes are created or altered in either source dashboard. If a selected plugin isn't installed or enabled, the Today card tells you how to set it up. A recorded work day still needs wake and sleep times to get a productivity verdict.

## Testing

Run `TZ=America/New_York node test.cjs` to exercise the dashboard's Markdown block with simulated Obsidian APIs. The original 1.0.0 development source was not distributed; the new integration is maintained in `automatic-time.js` and included in the compiled plugin.

