const days = [
  { date: "December 25", name: "Christmas Day", icon: "🎄", note: "The season begins with Christmas Day, celebrating the birth of Jesus and the joy of gathering together." },
  { date: "December 26", name: "St Stephen's Day", icon: "🕯️", note: "A day for kindness and generosity, named for Saint Stephen, whose feast day falls on December 26." },
  { date: "December 27", name: "St John's Day", icon: "🕊️", note: "The third day of Christmas is the feast of Saint John the Evangelist in many Christian traditions." },
  { date: "December 28", name: "Holy Innocents", icon: "🪽", note: "A quiet, reflective day in the Christmas season, traditionally remembering the Holy Innocents." },
  { date: "December 29", name: "Fifth Day", icon: "🔔", note: "Keep the celebrations going: share a song, a story, or a little seasonal cheer." },
  { date: "December 30", name: "Sixth Day", icon: "🍊", note: "Take a moment to enjoy the simple comforts of the season and time with loved ones." },
  { date: "December 31", name: "New Year's Eve", icon: "✨", note: "The seventh day brings the year to a close with hope, gratitude, and a little sparkle." },
  { date: "January 1", name: "New Year's Day", icon: "🎊", note: "Welcome the new year in the Christmas season with fresh hope and warm wishes." },
  { date: "January 2", name: "Ninth Day", icon: "🍪", note: "Make room for another day of festive treats, cozy moments, and Christmas joy." },
  { date: "January 3", name: "Tenth Day", icon: "🧣", note: "Wrap up warm and enjoy the peaceful glow of the season as the days count down." },
  { date: "January 4", name: "Eleventh Day", icon: "🎁", note: "The celebrations are nearly at their end—make this day special with a thoughtful surprise." },
  { date: "January 5", name: "Twelfth Night", icon: "👑", note: "Twelfth Night marks the last evening of the twelve days, just before the feast of Epiphany." },
  { date: "January 6", name: "Epiphany", icon: "🌟", note: "Epiphany celebrates the visit of the Magi, often called the Three Kings, and the light they followed. It is the joyful day-13 finale!" }
];

const grid = document.getElementById("days-grid");
const title = document.getElementById("detail-title");
const copy = document.getElementById("detail-copy");

days.slice(0, 12).forEach((day, index) => {
  const button = document.createElement("a");
  button.href = `Day${index + 1}.html`;
  button.className = "day-card";
  button.dataset.day = String(index);

  const number = document.createElement("span");
  number.className = "day-number";
  number.textContent = `Day ${index + 1}`;
  const icon = document.createElement("span");
  icon.className = "day-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = day.icon;
  const name = document.createElement("span");
  name.className = "day-name";
  name.textContent = day.name;
  const date = document.createElement("span");
  date.className = "day-date";
  date.textContent = day.date;
  button.append(number, icon, name, date);
  grid.append(button);
});

document.querySelectorAll("button.day-card[data-day]").forEach((button) => {
  button.addEventListener("click", () => {
    const day = days[Number(button.dataset.day)];
    document.querySelectorAll("button.day-card[data-day]").forEach((card) => {
      card.setAttribute("aria-pressed", String(card === button));
    });
    if (Number(button.dataset.day) === 12) {
      try {
        window.localStorage.setItem("merry-christmas-epiphany-opened", "true");
      } catch (error) {
        console.error("Unable to save the opened Epiphany present.", error);
      }
    }
    title.textContent = `Day ${Number(button.dataset.day) + 1}: ${day.name}`;
    copy.textContent = `${day.date} — ${day.note}`;
  });
});
