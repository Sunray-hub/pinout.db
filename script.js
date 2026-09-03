const MODULES = [
  {
    name: "DHT11 / DHT22",
    desc: "Temperature and humidity sensor",
    type: "Sensor",
    link: "dht.html",
  },
  {
    name: "BMP180",
    desc: "Digital barometric pressure sensor",
    type: "Pressure Sensor",
    link: "bmp180.html",
  },
];

const modulesContainer = document.getElementById("modules");
const searchInput = document.getElementById("search");

function renderModules(query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const visibleModules = MODULES.filter((module) =>
    `${module.name} ${module.desc} ${module.type}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  modulesContainer.replaceChildren();

  visibleModules.forEach((module) => {
    const card = document.createElement("a");
    const type = document.createElement("span");
    const title = document.createElement("h2");
    const description = document.createElement("p");
    const arrow = document.createElement("span");

    card.href = module.link;
    card.className = "module-card";
    card.setAttribute("aria-label", `Open ${module.name} pinout`);

    type.className = "module-card__type mono";
    type.textContent = module.type;
    title.textContent = module.name;
    description.textContent = module.desc;
    arrow.className = "module-card__arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "->";

    card.append(type, title, description, arrow);
    modulesContainer.appendChild(card);
  });
}

renderModules();
searchInput?.addEventListener("input", (event) => {
  renderModules(event.target.value);
});