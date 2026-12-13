# MediaForge 0.8.0 privacy notice

MediaForge has no account system, ad network or built-in usage analytics. The app does not upload local media for conversion or trimming. Processing runs on your PC. Network drives and cloud-synced folders are subject to their own sharing settings.

## When connections occur

- The online Windows installer contacts GitHub and its asset hosts for FFmpeg, FFprobe and Deno. They can receive your IP address, request time and client information.
- Analyzing or downloading a video sends the video identifier and normal network request details to YouTube and related Google media hosts. Shared tracking parameters are removed. No browser cookies or account login are requested.
- Check version is manual. With a configured repository and your confirmation, it requests the latest public release from GitHub. No history or media files are sent. With no repository configured, it opens a file picker instead.
- Release pages and download hosts have their own privacy practices. Windows and antivirus software may independently check apps and downloads.

## Data on your device

The local history.sqlite3 database beside MediaForge.exe contains titles, source paths or canonical URLs, timestamps, formats, settings, outcomes, diagnostic text and output locations. It is not encrypted. Anyone with access to that account or folder may see it. History persists after uninstall. Temporary files can remain after a crash. A manually invoked self-test writes MediaForge-test.log beside the app, which can include local paths.

Use Queue → Clear history to remove completed, cancelled, interrupted and failed entries. Pending jobs and exported media remain. Clearing records does not securely erase backups or disk remnants. To remove the whole database, close the app and delete only its history.sqlite3. Remove any unwanted logs separately. Redact file paths, URLs and personal information before sharing a bug report.
