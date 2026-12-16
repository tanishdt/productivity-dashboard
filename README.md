# Productivity Dashboard for Obsidian

A daily productivity dashboard inside your vault. Log when you wake up and go to sleep, choose a day type, and see how your productive hours compare with the time you had available.

- **Daily view:** See the day's available productive hours and a color-coded verdict.
- **Streaks and history:** Track consecutive good days and search past entries by date, day type, verdict, or note.
- **Multiple layouts:** Create a full dashboard in a note or use the plugin's commands to split it into individual blocks.

If your phone’s screen-time report splits a late night across two days, the [worked screen-time example](https://tools.tanish.digital/blog/obsidian/productivity-dashboard/track-screen-time-and-productivity/) shows what goes in each field and how to carry time over without counting it twice.

## Latest release

[1.8.0](https://github.com/tanishdt/productivity-dashboard/releases/tag/1.8.0)

The **Went to sleep** clock now suggests a bedtime date. Check it or override it with **Same day** or **Next day**. See [how overnight bedtimes work](#log-a-bedtime-across-midnight).

The **Activity** heatmap labels every color with its percentage range. Select **Edit ranges** to customize the cutoffs for this dashboard.

The daily **Verdict** shows the rating and percentage together, for example **Average day, 54%**. Hover over it to see productive time divided by available productive hours. The rating rules and saved logs are unchanged.

Open **Unproductive screen time** to enter phone usage, move after-midnight minutes to the right day, and subtract productive screen use. A carryover entered from either date updates the same transfer. See [the four fields and worked example](#log-screen-time-across-midnight). The repository is MIT-licensed.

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

## Log a bedtime across midnight

Sometimes the bedtime clock reads later than the wake-up clock, even though bedtime was **the next day**. For example, an entry starting at 3:00 a.m. Monday and ending at 5:30 a.m. Tuesday spans **26 hours 30 minutes**, not 2 hours 30 minutes. Comparing the clocks alone gives the wrong result.

1. Open the dashboard entry for the date you woke up.
2. Select the clock beside **Went to sleep**, or open **Edit selected day**. Enter the bedtime.
3. Check the date shown under **Bedtime date**. **Auto** suggests **Next day** if the time is at or before wake-up, or if both clocks are early morning and no more than four hours apart. Otherwise it suggests **Same day**. With no wake-up entered yet, an early-morning time before 6:00 a.m. suggests **Next day**.
4. If the suggestion is wrong, choose **Same day** or **Next day**, then **Save**. The dashboard saves the chosen date and won't guess again when you reopen that entry. You can change it anytime.

The entry stays on the wake-up day. **Hours awake** is the time between the two local clock readings, using the selected dates, minus **Extra sleep**. In the fictional Monday example above, logging a three-hour nap gives **23 hours 30 minutes awake**. A longer-than-24-hour entry is allowed. Older entries keep their existing calculations until you edit their bedtime. After-midnight phone usage remains a separate setting and isn't moved by changing the bedtime date.

## Activity heatmap ranges

The heatmap rates logged work days by **productive time ÷ available productive hours × 100**. Its default color bands are:

| Heatmap rating | Productive percentage |
| --- | --- |
| Very bad day | Under 30% |
| Bad day | 30% to under 50% |
| Average day | 50% to under 70% |
| Good day | 70% to under 80% |
| Excellent day | 80% and above |

Select **Activity → Edit ranges**. Enter four increasing whole percentages (1–100), then **Save**. The lowest band starts at 0%. To restore the defaults, choose **Reset to defaults** and **Save**. Changes recolor the heatmap for all dates on that dashboard; they do not change recorded hours, daily verdicts, targets, or streaks. Non-work days have separate colors, and unrated work days are unfilled.

## Log screen time across midnight

Tap **Unproductive screen time** on the daily card. All four fields are in one popup; enter as many as needed and press **Save** once. They are relative to the date selected at the top of the dashboard:

1. **Total screen time:** copy the full calendar-day total from your phone. Don't subtract anything yourself.
2. **Extra screen time for this day:** enter the minutes you used your phone after midnight, before going to sleep. These minutes are in the **next calendar day's** phone total.
3. **Screen time that belongs to the previous day:** use this when the **selected calendar day's** phone total includes time from the previous night. This is the same transfer as option 2 on the previous date. Enter it from either date, not both. Editing it from either side updates the same entry; clear the field or enter zero to remove it. **Fetch** fills this field from the amount already recorded on the previous day; you can still edit it before saving.

4. **Productive screen time:** enter the part of the adjusted total you spent productively on a screen, including any productive use after midnight that belongs to this day. Leave it blank to subtract nothing. This is not your total productive time from Study Dashboard, Work Dashboard, or manual tracking.

**Unproductive screen time = total screen time + extra screen time for this day − screen time that belongs to the previous day − productive screen time.**

### Example: sleeping at 5 a.m.

Suppose your phone shows **10 hours on Monday**, and you use it for **2 more hours after midnight** before going to sleep at 5 a.m. on Tuesday. Tuesday's phone report later shows **8 hours**, including those same 2 hours.

| Day | Phone total | This day's spillover | Previous day's spillover | Adjusted total | Productive screen time | Unproductive screen time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Monday | 10h | +2h | 0h | 12h | 3h | **9h** |
| Tuesday | 8h | 0h | −2h | 6h | 2h | **4h** |

On Monday you can log **2h** under **Extra screen time for this day**. On Tuesday, use **Fetch** for the amount already recorded on Monday, or enter **2h** manually if you did not log it on Monday. The two days still add up to 18 hours; none of the time gets counted twice. If you also stay up past midnight on Tuesday, enter Tuesday's own extra time separately.

The dashboard keeps phone totals unchanged in your daily notes. The daily card, graph, and history show unproductive screen time. CSV exports keep the adjusted total in `screen_min` and add `productive_screen_min` and `unproductive_screen_min`. Older notes need no migration: productive screen time is treated as zero until you enter it. If you haven't entered a phone total, unproductive screen time remains blank. The plugin doesn't read your phone's Screen Time or Digital Wellbeing records.

## Choose where productive time comes from

On the **Today** card, choose **Productive time source**:

- **Manual** (default): enter the time yourself as before.
- **Study Dashboard** or **Work Dashboard**: count completed sessions in that plugin, across its dashboards in this vault.
- **Study + Work dashboards**: count both. Overlapping sessions count once.

Selections are per Productivity Dashboard and apply from the local date you make the change. Switching modes does not modify your manual entries or earlier dates. Past automatic days continue to reflect their selected session logs; if a source is disabled or removed, its totals are unavailable, not zero. No notes are created or altered in either source dashboard. If a selected plugin isn't installed or enabled, the Today card tells you how to set it up. A recorded work day still needs wake and sleep times to get a productivity verdict.

## License

Productivity Dashboard is distributed under the [MIT License](LICENSE).

## Testing

Run `TZ=America/New_York node test.cjs` to exercise the dashboard's Markdown block with simulated Obsidian APIs. The original 1.0.0 development source was not distributed; the time integrations are maintained in `automatic-time.js`, `screen-time.js`, `screen-time-ui.js`, and `pane-width.js` and included in `main.js`. Run `node pane-width-test.cjs` for pane and window resize regression checks.

Maintained by [Tanish Vijay](https://www.tanish.digital/).

## Reuse and attribution

This plugin was created by [Tanish Vijay](https://tanish.digital/). Under the [MIT License](LICENSE), you must retain the original copyright and license notices in all copies or substantial portions of the software. If you publish a fork or build on this plugin, a credit in your README such as “Based on work by Tanish Vijay” is appreciated.

### Activity heatmap colors

**Bad day** defaults to a lighter red, **Very bad day** to deep red, and **Average day** to yellow.
Select **Activity → Edit colors** to customize the five rating colors and **Free day**, **Vacation**, and **Off day** for this dashboard. The calendar and legend update together. **Reset colors → Save** restores the default palette without changing the percentage ranges or daily logs.
