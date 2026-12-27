Marathon strength, in motion — home-screen app

These files are the whole app. Put them on any https web host, open the address on your
iPhone in Safari, then Share → Add to Home Screen.

Easiest free host (GitHub Pages):
  1. github.com → New repository (for example "strength"), public.
  2. Add file → Upload files → drop all the files from this folder → Commit.
  3. Settings → Pages → Source: "Deploy from a branch", branch main, folder / (root) → Save.
  4. After a minute the page is at https://<your-user>.github.io/strength/
  5. On the iPhone: open that address in Safari → Share → Add to Home Screen → Add.

Files:
  index.html               the page (self-contained apart from the 3D library and fonts from CDNs)
  manifest.webmanifest     app name, colours and icons
  icon-180.png, icon-192.png, icon-512.png, icon-512-maskable.png
  sw.js                    offline cache (registers only when served over https)
  avatar-female.json       the second figure (a woman), loaded when a female coach is chosen or the Figure setting says so
  voices.json              the list of built-in coaches (the first one is the default)
  voice-<name>.mp3/.json   one pack per coach: every line the coach can say, pre-recorded
                           Bella and Fenrir (American), Emma and Fable (British). The coaches play as ordinary audio,
                           so the voice follows AirPlay, Bluetooth and a mirrored TV together with the music. Pick one
                           under Builder → Voice coach → Voice; only the chosen coach is downloaded (16 MB, once, then
                           kept offline). The phone's own speech voice is used only if no pack can be loaded.

Natural motion (breathing, weight shifts, blinks, eye contact, a mouth that follows the coach's voice) is on by default;
Builder → Voice coach has the switch and the Figure choice (matches the coach / man / woman).

Updating: replace index.html (and bump VERSION in sw.js) — the app picks up the new page on its next open while online.
The voice files only change when the coach's lines change.
