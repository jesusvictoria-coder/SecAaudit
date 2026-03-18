// Inicializar almacenamiento
if (!localStorage.getItem("users")) localStorage.setItem("users", JSON.stringify([]));
if (!localStorage.getItem("data")) localStorage.setItem("data", JSON.stringify([]));
if (!localStorage.getItem("logs")) localStorage.setItem("logs", JSON.stringify([]));
if (!localStorage.getItem("alerts")) localStorage.setItem("alerts", JSON.stringify([]));

function logEvent(message) {
    let logs = JSON.parse(localStorage.getItem("logs"));
    logs.push(new Date().toLocaleString() + " - " + message);
    localStorage.setItem("logs", JSON.stringify(logs));
    renderLogs();
}

// ================= USUARIOS =================
function addUser() {
    let input = document.getElementById("newUser");
    let users = JSON.parse(localStorage.getItem("users"));

    users.push(input.value);
    localStorage.setItem("users", JSON.stringify(users));

    logEvent("Usuario agregado: " + input.value);
    input.value = "";
    renderUsers();
}

function renderUsers() {
    let list = document.getElementById("userList");
    let users = JSON.parse(localStorage.getItem("users"));

    list.innerHTML = "";
    users.forEach(u => {
        list.innerHTML += `<li>${u}</li>`;
    });
}

// ================= DATOS =================
function fakeEncrypt(text) {
    return btoa(text); // base64 (simulación)
}

function saveData() {
    let input = document.getElementById("dataInput");
    let data = JSON.parse(localStorage.getItem("data"));

    let encrypted = fakeEncrypt(input.value);
    data.push(encrypted);

    localStorage.setItem("data", JSON.stringify(data));

    logEvent("Dato guardado (encriptado)");
    input.value = "";
    renderData();
}

function renderData() {
    let list = document.getElementById("dataList");
    let data = JSON.parse(localStorage.getItem("data"));

    list.innerHTML = "";
    data.forEach(d => {
        list.innerHTML += `<li>${d}</li>`;
    });
}

// ================= SEGURIDAD =================
function generateAlert() {
    let alerts = JSON.parse(localStorage.getItem("alerts"));

    let types = ["Acceso no autorizado", "Intento de fuerza bruta", "IP sospechosa"];
    let random = types[Math.floor(Math.random() * types.length)];

    alerts.push(random);
    localStorage.setItem("alerts", JSON.stringify(alerts));

    logEvent("Alerta generada: " + random);
    renderAlerts();
}

// ================= RENDER ALERTS =================
function renderAlerts() {
    let list = document.getElementById("securityList");
    let alerts = JSON.parse(localStorage.getItem("alerts"));

    list.innerHTML = "";
    alerts.forEach(a => {
        list.innerHTML += `<li>${a}</li>`;
    });

    updateDashboard();
}

// ================= LOGS =================
function renderLogs() {
    let container = document.getElementById("logs");
    let logs = JSON.parse(localStorage.getItem("logs"));

    container.innerHTML = logs.map(l => `<p>${l}</p>`).join("");
}

// ================= DASHBOARD =================
function updateDashboard() {
    let alerts = JSON.parse(localStorage.getItem("alerts"));

    let critical = alerts.length;
    let medium = Math.floor(alerts.length / 2);
    let low = Math.floor(alerts.length / 3);

    document.getElementById("critical").innerText = "Riesgo Crítico: " + critical;
    document.getElementById("medium").innerText = "Riesgo Medio: " + medium;
    document.getElementById("low").innerText = "Riesgo Bajo: " + low;
}

// ================= INIT =================
function init() {
    renderUsers();
    renderData();
    renderAlerts();
    renderLogs();
    updateDashboard();
}

init();