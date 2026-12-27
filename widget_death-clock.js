// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: gray; icon-glyph: smile-wink;
// 💁‍♂️ https://shortcutomation.com/death-clock
const Widget = importModule("Widget");

const CONFIG = {
  DATE_OF_BIRTH: "1996-05-01",
  LIFE_EXPECTANCY: 94,
  FONT_SIZE: 24,
};

const ISO = new DateFormatter();
ISO.dateFormat = "yyyy-MM-dd";

const now = new Date();
const birth = ISO.date(CONFIG.DATE_OF_BIRTH);

const solarYearDays = 146097 / 400; // = 365.2425

const ageYears = daysBetween(birth, now) / solarYearDays;

const totalDays = CONFIG.LIFE_EXPECTANCY * solarYearDays;
const expiryDate = addDays(birth, totalDays);
const remainingDays = daysBetween(now, expiryDate);
const percentageLeft = (remainingDays / totalDays) * 100;

const widget = Widget.create();

const stack = widget.addStack();
stack.layoutVertically();

const heart = "❥";

Widget.addText(stack, `${heart} I’m ${ageYears.toFixed(2)} years old`, {
  size: CONFIG.FONT_SIZE,
  alignment: "left",
});

stack.addSpacer(6);

Widget.addText(
  stack,
  `${heart} My life is ${percentageLeft.toFixed(3)}% left`,
  {
    size: CONFIG.FONT_SIZE,
    alignment: "left",
  },
);

config.runsInWidget ? Script.setWidget(widget) : widget.presentMedium();

Script.complete();

// ================
// Helper functions
// ================

function daysBetween(a, b) {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.floor((b - a) / msPerDay);
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + Math.round(days));
  return d;
}
