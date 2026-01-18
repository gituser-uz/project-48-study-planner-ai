const subjectName = document.getElementById("subjectName");
const subjectLevel = document.getElementById("subjectLevel");
const addSubjectBtn = document.getElementById("addSubject");
const subjectList = document.getElementById("subjectList");

const dailyHoursInput = document.getElementById("dailyHours");
const generatePlanBtn = document.getElementById("generatePlan");
const weekPlan = document.getElementById("weekPlan");

let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// subject qo‘shish
addSubjectBtn.onclick = () => {
  if (!subjectName.value) return;

  const subject = {
    id: Date.now(),
    name: subjectName.value,
    level: Number(subjectLevel.value)
  };

  subjects.push(subject);
  saveSubjects();
  renderSubjects();

  subjectName.value = "";
};

// subjectlarni chiqarish
function renderSubjects() {
  subjectList.innerHTML = "";

  subjects.forEach(s => {
    const div = document.createElement("div");
    div.className = "subject-card";
    div.innerHTML = `
      <h3>${s.name}</h3>
      <span>Daraja: ${levelText(s.level)}</span>
    `;
    subjectList.appendChild(div);
  });
}

function levelText(level) {
  if (level === 1) return "Oson";
  if (level === 2) return "O‘rtacha";
  return "Qiyin";
}

// haftalik plan yaratish
generatePlanBtn.onclick = () => {
  const dailyHours = Number(dailyHoursInput.value);
  if (!dailyHours || subjects.length === 0) return;

  const plan = generateSmartPlan(subjects, dailyHours);
  renderWeekPlan(plan);
};

// AI taqsimlash algoritmi
function generateSmartPlan(subjects, dailyHours) {
  const totalWeight = subjects.reduce((sum, s) => sum + s.level, 0);

  const plan = {};

  days.forEach(day => {
    plan[day] = subjects.map(s => {
      const hours = ((s.level / totalWeight) * dailyHours).toFixed(1);
      return { name: s.name, hours };
    });
  });

  return plan;
}

// plan chiqarish
function renderWeekPlan(plan) {
  weekPlan.innerHTML = "";

  days.forEach(day => {
    const div = document.createElement("div");
    div.className = "day-card";

    div.innerHTML = `<h3>${day}</h3>`;

    plan[day].forEach(task => {
      const p = document.createElement("div");
      p.className = "task";
      p.textContent = `${task.name} — ${task.hours} soat`;
      div.appendChild(p);
    });

    weekPlan.appendChild(div);
  });
}

// localStorage
function saveSubjects() {
  localStorage.setItem("subjects", JSON.stringify(subjects));
}

renderSubjects();
