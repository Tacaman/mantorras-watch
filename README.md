# Mantorras watch app

A round Amazfit Active 2 (Zepp OS) app that shows one picture, full screen.

## Change the picture

Replace the picture in the [photo](photo) folder with one JPG or PNG. A couple of minutes
later, a new version appears under [Releases](../../releases).

## Install on the watch from an Android phone

The repository is private, so the phone hands the file to the Zepp app itself.

Once, in Termux:

```
pkg update -y && pkg install -y python && termux-setup-storage
```

For every version:

1. Download `mantorras-round.zip` from the latest release to the phone's Downloads folder, replacing the old one.
2. In Termux, run this and leave it open:

   ```
   mkdir -p ~/w && cp ~/storage/downloads/mantorras-round.zip ~/w/ && python -m http.server 8080 --bind 127.0.0.1 -d ~/w
   ```

3. In the Zepp app's Developer Mode, scan the code below. It is the same for every version.

<img src="install/mantorras-round-qr.png" width="300" alt="Install code">
