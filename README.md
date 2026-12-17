# Mantorras watch app

A round Amazfit Active 2 (Zepp OS) app that shows one picture, full screen.

## Change the picture

Replace the picture in the [photo](photo) folder with one JPG or PNG. A couple of minutes
later, a new version appears under [Releases](../../releases).

## Install on the watch

The Zepp app can only download the file while this repository is public.

1. In a browser, open **Settings → Danger Zone → Change visibility** and make the repository public.
2. In the Zepp app, open **Developer Mode → + → Scan** and scan the code below.
3. When the app is on the watch, make the repository private again.

<img src="install/mantorras-v7-qr.png" width="300" alt="Install code for version 7">

This code installs version 7. For a newer version, put its package in `install/` and make a
code for that file's address, starting with `zpkd1://raw.githubusercontent.com/`.
Builds are marked to expire after two days, so install a fresh one.

What did not work: sharing the file from the phone, and private GitHub links with a
temporary key. Packages also have to be built in preview mode (see the build workflow).
