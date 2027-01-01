SplatWorks Desktop brings all fourteen apps together in one installation. This update fixes a startup problem in LayoutSplat and refreshes dependencies for the office and media tools.

- You can resize the window while LayoutSplat opens a publication. It now waits for the first page layout before redrawing.
- GridSplat includes the updated Papa Parse CSV library. The office and media tools include refreshed build dependencies.
- Browser checks now exercise the full suite directly and wait for standalone editors to finish loading.

## Choose a download

| System | Files |
|---|---|
| Windows x64 | Use `-setup.exe` for per-user installation with the offline WebView2 installer. The portable ZIP requires WebView2 already installed. |
| macOS 14 or later | Choose the universal DMG or ZIP for Intel and Apple silicon. |
| Linux x64 | Choose the Debian package or portable `.tar.gz`. The apps use GTK 3 and WebKitGTK 4.1. |

Save open projects before updating. Replace the installed app with the new package. Updates to the website do not change previously installed copies. Compare the SHA-256 digest of each download with its matching `.sha256` file.

**Release candidate.** These builds have no verified Windows publisher signature or Apple notarization. macOS builds use ad hoc signing. Automated native and installer checks run on GitHub-hosted systems. Publisher signing and physical-device qualification are still pending.
