const scheduleContainer = document.getElementById("schedule");
const daySelect = document.getElementById("daySelect");

loadSchedule("A");

daySelect.addEventListener("change", () => {
loadSchedule(daySelect.value);
});

async function loadSchedule(letterDay){
try {
const response = await fetch(`${letterDay}.json`);
const data = await response.json();
displaySchedule(data);
} catch (error) {
scheduleContainer.innerHTML = "<p>Error loading schedule.</p>";
}

}

function displaySchedule(data) {
  scheduleContainer.innerHTML = "";

  data.classes.forEach(cls => {
    const div = document.createElement("div");
    div.className = "class-card";
    div.innerHTML = `
      <h3>${cls.course}</h3>
      <p><strong>Block:</strong> ${cls.block}</p>
      <p><strong>Time:</strong> ${cls.time}</p>
      <p><strong>Room:</strong> ${cls.room}</p>
   `;
scheduleContainer.appendChild(div);
  });
}