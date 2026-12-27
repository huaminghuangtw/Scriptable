// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: smile-wink;
const CONFIG = {
  QUOTE: {
    FONT_SIZE: 22,
  },
  AUTHOR: {
    FONT_NAME: "Avenir Next",
    FONT_SIZE: 14,
    TEXT_OPACITY: 0.8,
    TEXT_COLOR: Color.gray(),
  },
  SPACER: 15,
};

const Cache = importModule("Cache");
const Widget = importModule("Widget");

let cache = new Cache(Script.name());

let quote = await cache.getOrFetch(fetchQuote);

let widget = createWidget(quote);

config.runsInWidget ? Script.setWidget(widget) : widget.presentMedium();

Script.complete();

// ================
// Helper functions
// ================

// https://zenquotes.io
async function fetchQuote() {
  const response = await new Request(
    "https://zenquotes.io/api/random",
  ).loadJSON();

  return {
    q: response[0].q,
    a: response[0].a,
  };
}

function createWidget(quote) {
  let widget = Widget.create();

  let hasAuthor = quote.a !== "Unknown";

  Widget.addText(widget, quote.q, { size: CONFIG.QUOTE.FONT_SIZE });

  if (hasAuthor) {
    widget.addSpacer(CONFIG.SPACER);

    Widget.addText(widget, quote.a, {
      font: CONFIG.AUTHOR.FONT_NAME,
      size: CONFIG.AUTHOR.FONT_SIZE,
      opacity: CONFIG.AUTHOR.TEXT_OPACITY,
      color: CONFIG.AUTHOR.TEXT_COLOR,
    });
  }

  // 👉 Download this shortcut: https://shortcutomation.com/add-to-inbox
  widget.url =
    `shortcuts://run-shortcut?` +
    `name=${encodeURIComponent("📥 Add to Inbox")}&` +
    `input=${encodeURIComponent(
      hasAuthor
        ? `“${quote.q.trim()}” — ${quote.a.trim()}`
        : `“${quote.q.trim()}”`,
    )}`;

  return widget;
}
