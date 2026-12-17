import * as hmUI from "@zos/ui";

// picture.png is made at the exact screen size by scripts/prepare.mjs,
// so it fills the whole screen from the top-left corner.
Page({
  onInit() {
    hmUI.setStatusBarVisible(false); // the square model draws a title bar by default
  },
  build() {
    hmUI.createWidget(hmUI.widget.IMG, { x: 0, y: 0, src: "picture.png" });
  },
});
