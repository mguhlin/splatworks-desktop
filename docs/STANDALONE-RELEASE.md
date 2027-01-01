Choose a file beginning with the name of the app you want. Each app installs independently.

| App | Use it for |
|---|---|
| AudioSplat | Edit multitrack audio and export WAV or MP3 files. |
| CipherSplat | Encrypt and restore files and folders. |
| GIFsplat | Arrange animation frames and adjust timing. |
| ImageSplat | Edit layers, add lettering and remove backgrounds offline. |
| QRSplat | Create and export QR codes. |
| VideoSplat | Edit timelines, captions and audio, then export video. |

The installed editors now show file status in the app header. Look for unsaved changes after an export, a cancelled save or an unsuccessful write. Browser navigation and introductory text have been simplified where the installed app supplies its own controls.

## Choose a download

| System | Files |
|---|---|
| Windows x64 | Use `-setup.exe` for per-user installation with the offline WebView2 installer. The portable ZIP requires WebView2 already installed. |
| macOS 14 or later | Choose the universal DMG or ZIP for Intel and Apple silicon. |
| Linux x64 | Choose the Debian package or portable `.tar.gz`. The apps use GTK 3 and WebKitGTK 4.1. |

Save open projects before updating. Replace the installed app with the new package. Updates to the website do not change previously installed copies. Compare the SHA-256 digest of each download with its matching `.sha256` file.

**Release candidate.** These builds have no verified Windows publisher signature or Apple notarization. macOS builds use ad hoc signing. Automated native and installer checks run on GitHub-hosted systems. Publisher signing and physical-device qualification are still pending.
