/*
 * MOTOR CARD BATTLE
 * Starter UI only. Seed cars below are clearly marked as examples;
 * they are not a verified catalogue. Real vehicle data will be added
 * as sourced records with generation/year/grade/engine/drivetrain/market.
 */
const starterCars = [
  { maker: "TOYOTA", name: "Crown Athlete", grade: "G (S200)", year: "2008", engine: "3.5L V6", drive: "FR", power: "315 PS", sample: true },
  { maker: "NISSAN", name: "Skyline Coupe", grade: "370GT Type SP (V36)", year: "2007", engine: "3.7L V6", drive: "FR", power: "333 PS", sample: true },
  { maker: "HONDA", name: "Civic Type R", grade: "FD2", year: "2007", engine: "2.0L NA", drive: "FF", power: "225 PS", sample: true },
  { maker: "SUBARU", name: "Impreza WRX STI", grade: "GRB", year: "2008", engine: "2.0L Turbo", drive: "AWD", power: "308 PS", sample: true }
];

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    panels.forEach((panel) => { panel.hidden = panel.id !== tab.dataset.panel; });
  });
});

const list = document.getElementById("car-list");
const count = document.getElementById("car-count");
function renderCars(cars) {
  count.textContent = cars.length + "台";
  if (!cars.length) {
    list.innerHTML = '<p class="empty">車両データがありません。</p>';
    return;
  }
  list.innerHTML = cars.map((car) => `
    <article class="car-card">
      <div class="maker">${escapeHTML(car.maker)}</div>
      <h3>${escapeHTML(car.name)}</h3>
      <p>${escapeHTML(car.grade)} / ${escapeHTML(car.year)}</p>
      <p>${escapeHTML(car.engine)} ・ ${escapeHTML(car.drive)}</p>
      <div class="stats"><span>${escapeHTML(car.power)}</span><span>${car.sample ? "STARTER SAMPLE" : "GARAGE"}</span></div>
    </article>`).join("");
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
renderCars(starterCars);