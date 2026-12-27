// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: smile-wink;
// 💁‍♂️ https://github.com/huaminghuangtw/Dear-Today-Me
const CONFIG = {
  FONT_SIZE: 18,
};

const Utils = importModule("Utils");
const Cache = importModule("Cache");
const Widget = importModule("Widget");

let cache = new Cache(Script.name());

let randomParagraph = await cache.getOrFetch(fetchRandomParagraph);

let widget = createWidget(randomParagraph);

config.runsInWidget ? Script.setWidget(widget) : widget.presentLarge();

Script.complete();

// ================
// Helper functions
// ================

async function fetchRandomParagraph() {
  let fileContent = await Utils.getFileContent(
    "huaminghuangtw",
    "Dear-Today-Me",
    "index.md",
  );
  let allParagraphs = fileContent.split("\n\n");

  // Skip frontmatter, salutation, and closing lines
  let selectedParagraphs = allParagraphs.slice(2, allParagraphs.length - 2);

  let i = Utils.getRandomIndex(selectedParagraphs.length - 1);

  let first = Utils.convertMarkdownToPlainText(selectedParagraphs[i]).trim();
  let second = Utils.convertMarkdownToPlainText(selectedParagraphs[i + 1]).trim();

  return {
    text: first + " " + second,
    lineNumber: fileContent
      .slice(0, fileContent.indexOf(selectedParagraphs[i]))
      .split("\n").length,
  };
}

function createWidget(t) {
  let widget = Widget.create();

  Widget.addText(widget, t.text, { size: CONFIG.FONT_SIZE });

  widget.url = `https://github.com/huaminghuangtw/Dear-Today-Me/blob/main/index.md?plain=1#L${t.lineNumber}`;

  return widget;
}
