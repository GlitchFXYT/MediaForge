# Install MediaForge on Windows x64

1. Get the setup executable and SHA256SUMS.txt from the same trusted release. Compare the hash with a trusted publisher record before running. In PowerShell in the download folder, use `Get-FileHash .\MediaForge-Setup-0.8.0-x64.exe`. A match verifies consistency with that record, not publisher identity.
2. Run Setup. This unsigned build needs a network connection for verified tool downloads. Choose a writable per-user folder. Close earlier versions before upgrading. Leave the desktop shortcut selected if wanted.
3. Open MediaForge from Start. Check **System info** for the local tools. No separate Python install is needed.
4. For local files, drop a file in Converter or Trimmer. Select tracks, format, quality and destination. Enter clip times as seconds or HH:MM:SS.mmm. Queue the job and open Queue to check progress.
5. For a video you are authorized to save, paste a single YouTube link into Downloader. Analyze, select a format and quality, then queue it. Availability varies by video.

## Troubleshooting

- **Windows or antivirus warning** — Stop. Check the source and file hash. Do not bypass a block, restore a flagged file or add exclusions. Record the detection name and the exact affected resource in Windows Security. Share only redacted details with the distributor.
- **Setup cannot download or verify tools** — Check your connection, free space and access to GitHub. A hash mismatch requires a trusted updated installer.
- **No audio, missing video option or failed export** — Check whether the source actually contains the track, check available disk space and select a writable folder. Hover over the Queue details to read errors.
- **Interrupted job** — Check the destination first. Restore the original source path if needed, then select Retry. A retry starts from the beginning.
- **YouTube unavailable** — Verify the URL, connection and permissions. Live or restricted content may be unavailable. There is no sign-in or access-control workaround.
- **Version check** — Click Check version and confirm to contact GitHub for the latest stable release of GlitchFXYT/MediaForge. Until a public stable release exists, the check may report that no release could be retrieved. Updates are never installed automatically.
- **Remove** — Close MediaForge. Open Settings → Apps → Installed apps → MediaForge → Uninstall. History and personal files stay on disk. See PRIVACY.md for removal steps.
