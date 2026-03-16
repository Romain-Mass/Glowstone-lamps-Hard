let lights = [];
let nextId = 1;

const form = document.getElementById("add-form");
const input = document.getElementById("light-name");
const nameError = document.getElementById("name-error");
const lightsGrid = document.getElementById("lights-grid");
const stats = document.getElementById("stats");
const btnAllOn = document.getElementById("all-on");
const btnAllOff = document.getElementById("all-off");

function renderLights() {
	lightsGrid.innerHTML = "";

	lights.forEach((light) => {
		const card = document.createElement("div");
		card.classList.add(
			"light-card",
			light.status === "ON" ? "light-on" : "light-off",
		);

		const img = document.createElement("img");
		img.src =
			light.status === "ON"
				? "assets/Glowstone-on.webp"
				: "assets/Glowstone-off.webp";
		img.alt = light.status === "ON" ? "Glowstone ON" : "Glowstone OFF";

		const name = document.createElement("h3");
		name.textContent = light.name;

		const badge = document.createElement("span");
		badge.classList.add("status-badge");
		badge.textContent = light.status;

		const toggleBtn = document.createElement("button");
		toggleBtn.textContent = light.status === "ON" ? "Turn OFF" : "Turn ON";
		toggleBtn.addEventListener("click", () => toggleLight(light.id));

		const deleteBtn = document.createElement("button");
		deleteBtn.classList.add("delete-btn");
		deleteBtn.textContent = "Delete";
		deleteBtn.addEventListener("click", () => deleteLight(light.id));

		card.appendChild(img);
		card.appendChild(name);
		card.appendChild(badge);
		card.appendChild(toggleBtn);
		card.appendChild(deleteBtn);

		lightsGrid.appendChild(card);
	});

	renderStats();
}

function renderStats() {
	const onCount = lights.filter((l) => l.status === "ON").length;
	const offCount = lights.filter((l) => l.status === "OFF").length;
	stats.textContent = `${onCount} light(s) ON — ${offCount} light(s) OFF`;
}

function addLight(name) {
	lights.push({ id: nextId++, name, status: "OFF" });
	renderLights();
}

function toggleLight(id) {
	const light = lights.find((l) => l.id === id);
	if (light) {
		light.status = light.status === "ON" ? "OFF" : "ON";
		renderLights();
	}
}

function deleteLight(id) {
	const index = lights.findIndex((l) => l.id === id);
	if (index !== -1) {
		lights.splice(index, 1);
		renderLights();
	}
}

form.addEventListener("submit", (e) => {
	e.preventDefault();

	const value = input.value.trim();

	if (value.length < 3) {
		nameError.textContent = "Le nom doit contenir au minimum 3 caractères.";
		return;
	}

	nameError.textContent = "";
	addLight(value);
	input.value = "";
});

input.addEventListener("input", () => {
	nameError.textContent = "";
});

btnAllOn.addEventListener("click", () => {
	lights.forEach((l) => (l.status = "ON"));
	renderLights();
});

btnAllOff.addEventListener("click", () => {
	lights.forEach((l) => (l.status = "OFF"));
	renderLights();
});

renderStats();
