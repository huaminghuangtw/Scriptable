// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: smile-wink;
// 💁‍♂️ https://github.com/huaminghuangtw/Evergreen-Lists
const CONFIG = {
  FONT_SIZE: 20,
};

const Utils = importModule("Utils");
const Cache = importModule("Cache");
const Widget = importModule("Widget");

let cache = new Cache(Script.name());

let randomJournalPrompt = await cache.getOrFetch(fetchRandomJournalPrompt);

let widget = createWidget(randomJournalPrompt);

config.runsInWidget ? Script.setWidget(widget) : widget.presentMedium();

Script.complete();

// ================
// Helper functions
// ================

async function fetchRandomJournalPrompt() {
  let fileContent = await Utils.getFileContent(
    "huaminghuangtw",
    "Evergreen-Lists",
    "journal-prompt/journal-prompt.json",
  );

  let reminders = JSON.parse(fileContent).reminders;
  let candidates = reminders.filter(
    (r) => r.subtasks.length > 0 && !r.flagged,
  );
  let reminder = Utils.getRandomItem(candidates);
  let prompt = Utils.getRandomItem(reminder.subtasks).name;

  return Utils.convertMarkdownToPlainText(prompt);
}

function createWidget(t) {
  let widget = Widget.create();

  Widget.addText(widget, t, { size: CONFIG.FONT_SIZE });

  return widget;
}
