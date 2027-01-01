Open saved office projects directly from Home. The **Open now** list shows the apps you used in this session and flags unsaved changes. It clears when you quit.

- WriteSplat distinguishes a project file on your device from a copy kept in a browser.
- The app header reports unsaved work and save outcomes. Save an editable project before exporting a finished copy.
- PlanSplat removes unavailable connection prompts. GridSplat keeps keyboard focus inside dialogs. The desktop shell keeps its own Home navigation separate from browser links.

## Choose a download

| System | Files |
|---|---|
| Windows x64 | Use `-setup.exe` for per-user installation with the offline WebView2 installer. The portable ZIP requires WebView2 already installed. |
| macOS 14 or later | Choose the universal DMG or ZIP for Intel and Apple silicon. |
| Linux x64 | Choose the Debian package or portable `.tar.gz`. The apps use GTK 3 and WebKitGTK 4.1. |

Save open projects before updating. Replace the installed app with the new package. Updates to the website do not change previously installed copies. Compare the SHA-256 digest of each download with its matching `.sha256` file.

**Release candidate.** These builds have no verified Windows publisher signature or Apple notarization. macOS builds use ad hoc signing. Automated native and installer checks run on GitHub-hosted systems. Publisher signing and physical-device qualification are still pending.
