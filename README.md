# Mantorras watch app

A round Amazfit Active 2 (Zepp OS) app that shows your photos full screen. Tap the screen
to see the next photo.

## Change the photos

Put up to 20 JPG or PNG photos in the [photo](photo) folder (on the phone: open the folder,
then **Add file → Upload files**). They are shown in name order. A couple of minutes later,
a new version is built and the install code below installs it.

## Install on the watch

The Zepp app can only download the file while this repository is public.

1. In a browser, open **Settings → Danger Zone → Change visibility** and make the repository public.
2. In the Zepp app, open **Developer Mode → + → Scan** and scan the code below.
3. When the app is on the watch, make the repository private again.

<img src="install/mantorras-qr.png" width="300" alt="Install code for the newest version">

This code always installs the newest build: every build saves its package as
`install/mantorras.zip`, at
`zpkd1://raw.githubusercontent.com/Tacaman/mantorras-watch/main/install/mantorras.zip`.
Builds are marked to expire after two days, so install a fresh one. To get a fresh build
without changing anything, open **Actions → Build → Run workflow**.

What did not work: sharing the file from the phone, and private GitHub links with a
temporary key. Packages also have to be built in preview mode (see the build workflow).
