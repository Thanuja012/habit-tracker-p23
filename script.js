const calendar = document.getElementById("calendar");
const streakEl = document.getElementById("streak");
const progressText = document.getElementById("progressText");

let habitData =
  JSON.parse(localStorage.getItem("habitData")) || Array(30).fill(0);

/* Generate Calendar */
function generateCalendar() {
  calendar.innerHTML = "";

  habitData.forEach((level, index) => {
    const day = document.createElement("div");
    day.classList.add("day");

    if (level > 0) {
      day.classList.add(`level-${level}`);
    }

    day.innerText = index + 1;

    day.addEventListener("click", () => {
      habitData[index]++;

      if (habitData[index] > 4) habitData[index] = 0;

      saveData();
      generateCalendar();
      updateStats();
    });

    calendar.appendChild(day);
  });
}

/* Save Data */
function saveData() {
  localStorage.setItem("habitData", JSON.stringify(habitData));
}

/* Reset */
function resetTracker() {
  if (confirm("Reset all progress?")) {
    habitData = Array(30).fill(0);
    saveData();
    generateCalendar();
    updateStats();
  }
}

/* Update Stats */
function updateStats() {
  let completedDays = habitData.filter(v => v > 0).length;
  let percent = Math.round((completedDays / habitData.length) * 100);

  progressText.innerText = percent + "%";

  // Calculate streak
  let streak = 0;
  for (let i = habitData.length - 1; i >= 0; i--) {
    if (habitData[i] > 0) streak++;
    else break;
  }

  streakEl.innerText = streak;
}

generateCalendar();
updateStats();
