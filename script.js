const calendar = document.getElementById("calendar");
const monthLabel = document.getElementById("month");
const todayLabel = document.getElementById("today");

const now = new Date();

const year = now.getFullYear();
const month = now.getMonth();
const today = now.getDate();

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const weekNames = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];

monthLabel.textContent = `${monthNames[month]} ${year}`;
todayLabel.textContent = `${today} ${weekNames[now.getDay()]}`;

const firstDay = new Date(year, month, 1).getDay();
const lastDate = new Date(year, month + 1, 0).getDate();

// 日本の祝日（簡易版）
const holidays = [
  "2026-01-01",
  "2026-02-11",
  "2026-02-23",
  "2026-04-29",
  "2026-05-03",
  "2026-05-04",
  "2026-05-05",
  "2026-11-03",
  "2026-11-23"
];

for (let i = 0; i < firstDay; i++) {
  const empty = document.createElement("div");
  empty.className = "day empty";
  calendar.appendChild(empty);
}

for (let d = 1; d <= lastDate; d++) {
  const day = document.createElement("div");
  day.className = "day";
  day.textContent = d;

  const currentDate = new Date(year, month, d);
  const week = currentDate.getDay();

  const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  if (week === 0) {
    day.classList.add("sunday");
  }

  if (week === 6) {
    day.classList.add("saturday");
  }

  if (holidays.includes(dateString)) {
    day.classList.add("holiday");
  }

  if (d === today) {
    day.classList.add("today");
  }

  calendar.appendChild(day);
}