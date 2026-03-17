const API = "https://vigil-osint.onrender.com";

// LOGIN
async function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    let res = await fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, pass })
    });

    let data = await res.json();
    if (data.token) {
        localStorage.setItem("token", data.token);
        window.location = "dashboard.html";
    } else {
        alert("Access denied");
    }
}

function logout() {
    localStorage.clear();
    window.location = "index.html";
}

// ADD TARGET
async function addTarget() {
    let token = localStorage.getItem("token");

    await fetch(API + "/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify({
            target: document.getElementById("target").value,
            notes: document.getElementById("notes").value
        })
    });

    loadCases();
}

// LOAD CASES
async function loadCases() {
    let res = await fetch(API + "/cases");
    let data = await res.json();

    let list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(c => {
        list.innerHTML += `<li>🎯 ${c[0]} - ${c[1]}</li>`;
    });
}

// AI ANALYZE
async function aiAnalyze() {
    let target = document.getElementById("target").value;

    let res = await fetch(API + "/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target })
    });

    let data = await res.json();
    document.getElementById("aiBox").innerText = data.analysis;
}

// LOAD MAP
async function loadMap() {
    let map = L.map('map').setView([20, 0], 2);
    L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_dark/{z}/{x}/{y}{r}.png').addTo(map);

    let res = await fetch(API + "/cameras");
    let cams = await res.json();

    cams.forEach(cam => {
        L.marker([cam.lat, cam.lng]).addTo(map)
            .bindPopup(`<b>${cam.name}</b><br><a href="${cam.url}" target="_blank">OPEN CAMERA</a>`);
    });
}

// INITIALIZE
loadCases();
loadMap();