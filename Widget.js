// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: magic;
const FONT_NAME = "IowanOldStyle-BoldItalic";

function create() {
  const widget = new ListWidget();
  widget.backgroundColor = Color.black();
  return widget;
}

function addText(target, text, {
  font = FONT_NAME,
  size = 18,
  color = Color.white(),
  opacity = 1,
  minScale = 0.1,
  alignment = "center",
} = {}) {
  const t = target.addText(text);
  if (alignment === "left") {
    t.leftAlignText();
  } else {
    t.centerAlignText();
  }
  t.font = new Font(font, size);
  t.minimumScaleFactor = minScale;
  t.textColor = color;
  t.textOpacity = opacity;
  return t;
}

module.exports = { create, addText };
