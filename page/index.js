import * as hmUI from "@zos/ui";
import { PHOTO_COUNT } from "./photos";

// scripts/prepare.mjs makes picture0.png, picture1.png, ... at the exact screen size,
// one for each photo in photo/, and writes how many there are to page/photos.js.
// Tapping the screen shows the next one, and wraps back to the first.
let current = 0;

Page({
  build() {
    const img = hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, w: 466, h: 466, src: "picture0.png" });
    img.addEventListener(hmUI.event.CLICK_UP, () => {
      if (PHOTO_COUNT < 2) return;
      current = (current + 1) % PHOTO_COUNT;
      img.setProperty(hmUI.prop.SRC, `picture${current}.png`);
    });
  },
});
