// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: smile-wink;
// 💁‍♂️ https://github.com/huaminghuangtw/Weekly-Mindware-Update
const CONFIG = {
  FONT_SIZE: 18,
};

const Utils = importModule("Utils");
const Cache = importModule("Cache");
const Widget = importModule("Widget");

let cache = new Cache(Script.name());

let randomQuote = await cache.getOrFetch(fetchRandomQuote);

let widget = createWidget(randomQuote);

config.runsInWidget ? Script.setWidget(widget) : widget.presentMedium();

Script.complete();

// ================
// Helper functions
// ================

async function fetchRandomQuote() {
  let files = await Utils.getRepoTree(
    "huaminghuangtw",
    "Weekly-Mindware-Update",
  );

  let today = new Date();
  let df = new DateFormatter();
  df.dateFormat = "w";
  let weekNumber = df.string(today);

  let filePath = Utils.getRandomItem(
    files.filter((f) => f.path.includes(`w${weekNumber}`) && f.path.endsWith(".md")),
  ).path;

  let fileContent = await Utils.getFileContent(
    "huaminghuangtw",
    "Weekly-Mindware-Update",
    filePath,
  );

  let sectionContent = fileContent
    .split("\n")
    .filter((line) => line.startsWith("*"))
    .map((line) => line.slice(1).trim())
    .slice(0, 5);

  return Utils.convertMarkdownToPlainText(Utils.getRandomItem(sectionContent));
}

function createWidget(t) {
  let widget = Widget.create();

  Widget.addText(widget, t, { size: CONFIG.FONT_SIZE });

  // 👉 Download this shortcut: https://shortcutomation.com/add-to-inbox
  widget.url =
    `shortcuts://run-shortcut?` +
    `name=${encodeURIComponent("📥 Add to Inbox")}&` +
    `input=${encodeURIComponent(t)}`;

  return widget;
}
