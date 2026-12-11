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

This repository distributes the compiled plugin. The original development source was not included in the 1.0.0 package.
