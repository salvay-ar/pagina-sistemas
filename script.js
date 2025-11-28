// Estado de la aplicación
let currentCourse = "2DO AÑO A";
let attendanceData = {};

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
  setupEventListeners();
  loadAttendanceData();
  generateTableRows();
  updateTotalPresent();
});

function initializeApp() {
  // Cargar datos del localStorage
  const savedData = localStorage.getItem("attendanceData");
  if (savedData) {
    attendanceData = JSON.parse(savedData);
  }
}

function setupEventListeners() {
  // Botones de cursos
  const courseButtons = document.querySelectorAll(".course-btn");
  courseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      courseButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCourse = btn.dataset.course;
      updateCourseDisplay();
      loadAttendanceData();
      updateTotalPresent();
    });
  });

  //Menu
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".sidebar");
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  // Selectores de fecha
  const dayInput = document.getElementById("dayInput");
  const monthInput = document.getElementById("monthInput");
  const yearInput = document.getElementById("yearInput");
  [dayInput, monthInput, yearInput].forEach((input) => {
    input.addEventListener("change", () => {
      loadAttendanceData();
      updateTotalPresent();
    });
  });
  const saveBtn = document.getElementById("saveBtn");
  saveBtn.addEventListener("click", saveAttendanceData);
}

function updateCourseDisplay() {
  const courseDisplay = document.getElementById("currentCourse");
  const displayText = currentCourse.replace("AÑO ", "");
  courseDisplay.textContent = displayText;
}

function generateTableRows() {
  const tbody = document.getElementById("attendanceBody");
  tbody.innerHTML = "";
  const students = [
    "Juan Pérez",
    "María López",
    "Carlos Gómez",
    "Ana Fernández",
    "Lucas Martínez",
    "Sofía Rodríguez",
    "Diego Sánchez",
    "Valentina Díaz",
    "Matías Torres",
    "Camila Ramírez",
    "Federico Morales",
    "Lucía Castro",
    "Joaquín Herrera",
    "Emma Vargas",
    "Nicolás Jiménez",
  ];
  for (let i = 0; i < 15; i++) {
    //Genera las filas de la tabla (15 filas)
    const row = document.createElement("tr");

    //Columna DNI
    const dniCell = document.createElement("td");
    dniCell.textContent = "";
    row.appendChild(dniCell);

    //Columna nombre y apellido
    const nameCell = document.createElement("td");
    nameCell.textContent = students[i] || `Alumno ${i + 1}`;
    row.appendChild(nameCell);

    //Columnas de asistencia(1-13)
    for (let j = 1; j <= 13; j++) {
      const cell = document.createElement("td");
      cell.classList.add("clickable");
      cell.dataset.row = i;
      cell.dataset.col = j;

      cell.addEventListener("click", () => {
        //toggle
        cell.classList.toggle("present");
        if (j === 13) {
          updateTotalPresent();
        }
      });

      row.appendChild(cell);
    }

    tbody.appendChild(row);
  }
}

function updateTotalPresent() {
  const presentCells = document.querySelectorAll(
    ".attendance-table tbody td.present[data-col='13']"
  );
  const total = presentCells.length;
  document.getElementById("totalPresent").textContent = total;
}

function getStorageKey() {
  //busca en el localStorage con la fecha
  const day = document.getElementById("dayInput").value;
  const month = document.getElementById("monthInput").value;
  const year = document.getElementById("yearInput").value;
  return `${currentCourse}_${year}-${month}-${day}`;
}

function saveAttendanceData() {
  const key = getStorageKey();
  const cells = document.querySelectorAll(
    ".attendance-table tbody td.clickable"
  );
  const data = [];

  cells.forEach((cell) => {
    if (cell.classList.contains("present")) {
      data.push({
        row: cell.dataset.row,
        col: cell.dataset.col,
      });
    }
  });

  attendanceData[key] = data;
  localStorage.setItem("attendanceData", JSON.stringify(attendanceData));

  const now = new Date();
  const timestamp = `ACTUALIZADO ${now.getDate()}.${
    now.getMonth() + 1
  }.${now.getFullYear()} ${now.getHours()}:${String(now.getMinutes()).padStart(
    2,
    "0"
  )} ${now.getHours() >= 12 ? "PM" : "AM"}`;
  document.getElementById("timestamp").textContent = timestamp;

  const saveBtn = document.getElementById("saveBtn");
  const originalText = saveBtn.textContent;
  saveBtn.textContent = "✓ GUARDADO";
  setTimeout(() => {
    saveBtn.textContent = originalText;
  }, 2000);
}

function loadAttendanceData() {
  const key = getStorageKey();
  const data = attendanceData[key];

  const cells = document.querySelectorAll(
    ".attendance-table tbody td.clickable"
  );
  cells.forEach((cell) => cell.classList.remove("present"));

  if (data && Array.isArray(data)) {
    ///datos de asistencia guardados
    data.forEach((item) => {
      const cell = document.querySelector(
        `.attendance-table tbody td[data-row="${item.row}"][data-col="${item.col}"]`
      );
      if (cell) {
        cell.classList.add("present");
      }
    });
  }

  updateTotalPresent();
}

document.getElementById("dayInput").addEventListener("input", function () {
  if (this.value > 31) this.value = 31;
  if (this.value < 1) this.value = 1;
});

document.getElementById("monthInput").addEventListener("input", function () {
  if (this.value > 12) this.value = 12;
  if (this.value < 1) this.value = 1;
});

document.getElementById("yearInput").addEventListener("input", function () {
  if (this.value > 2030) this.value = 2030;
  if (this.value < 2020) this.value = 2020;
});
