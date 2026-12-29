const exhibition = document.querySelector(".exhibit");
const collection = exhibition.querySelector(".collection");
const cards = [...collection.querySelectorAll(".scene")];
const shelf = exhibition.querySelector(".shelf");
const tray = shelf.querySelector(".stamps");
const reverseStamp = document.querySelector(".mail .paper-stamp img");
const number = n => String(n).padStart(2, "0");
let current = 0;

const stamps = cards.map((card, index) => {
  const button = document.createElement("button");
  button.type = "button";
  const picture = document.createElement("span");
  picture.className = "paper-stamp";
  const image = new Image();
  image.alt = "";
  image.src = card.querySelector(".landscape").src.replace(".webp", "-small.webp");
  picture.append(image);
  const label = document.createElement("span");
  label.className = "label";
  label.textContent = card.querySelector("h2").textContent;
  button.append(picture, label);
  button.addEventListener("click", () => show(index));
  tray.append(button);
  return button;
});

function show(index) {
  current = (index + cards.length) % cards.length;
  cards.forEach((card, i) => {
    card.classList.toggle("current", i === current);
    card.inert = i !== current;
    stamps[i].setAttribute("aria-pressed", i === current);
  });
  reverseStamp.src = stamps[current].querySelector("img").src;
  shelf.querySelector(".counter b").textContent = number(current + 1);
  shelf.querySelector("[role=status]").textContent =
    "第 " + (current + 1) + " 张，共 " + cards.length + " 张，" + stamps[current].textContent;
}

shelf.querySelector(".counter span").textContent = number(cards.length);
shelf.querySelectorAll("[data-step]").forEach(button => {
  button.addEventListener("click", () => show(current + Number(button.dataset.step)));
});
document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
  if (!exhibition.contains(event.target) && event.target !== document.body) return;
  if (exhibition.getBoundingClientRect().bottom < innerHeight / 2) return;
  event.preventDefault();
  const fromStamp = tray.contains(event.target);
  const fromLink = collection.contains(event.target);
  show(current + (event.key === "ArrowRight" ? 1 : -1));
  if (fromStamp) stamps[current].focus({ preventScroll: true });
  if (fromLink) cards[current].querySelector(".visit").focus({ preventScroll: true });
});
let start;
collection.addEventListener("touchstart", event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
collection.addEventListener("touchend", event => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.7)) show(current + (dx < 0 ? 1 : -1));
}, { passive: true });

show(0);
exhibition.classList.add("enhanced");
shelf.hidden = false;

// Enhance the same public entries that are imported by Status.
const directory = document.querySelector("#directory");
const categories = [...directory.querySelectorAll(".branch")];
const picker = directory.querySelector(".sections");
const search = directory.querySelector("input");
const feedback = directory.querySelector(".search-state");
const sections = categories.map(section => {
  const link = document.createElement("a");
  link.href = "#" + section.id;
  link.textContent = section.querySelector("h3").textContent;
  picker.append(link);
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, "", link.hash);
    selectCategory(section);
  });
  return link;
});

function selectCategory(active) {
  search.value = "";
  feedback.hidden = true;
  for (const item of directory.querySelectorAll("li")) item.hidden = false;
  categories.forEach((section, i) => {
    section.hidden = active !== section;
    if (active === section) sections[i].setAttribute("aria-current", "true");
    else sections[i].removeAttribute("aria-current");
  });
}

function handleLocation() {
  const target = categories.find(section => "#" + section.id === location.hash);
  if (location.hash === "#changelog") {
    const log = document.querySelector(".log");
    log.open = true;
    log.scrollIntoView({ behavior: "instant" });
  }
  if (target) {
    selectCategory(target);
    directory.scrollIntoView({ behavior: "instant" });
  } else if (location.hash === "#directory" || !directory.classList.contains("enhanced")) {
    selectCategory(categories[0]);
  }
}

search.addEventListener("input", () => {
  const query = search.value.toLowerCase().trim();
  if (!query) return selectCategory(categories.find(section => "#" + section.id === location.hash) || categories[0]);
  let found = 0;
  categories.forEach((section, i) => {
    sections[i].removeAttribute("aria-current");
    let matches = 0;
    for (const item of section.querySelectorAll("li")) {
      const link = item.querySelector(".site-link");
      item.hidden = !link || !link.textContent.toLowerCase().includes(query);
      if (!item.hidden) matches++;
    }
    section.hidden = matches === 0;
    found += matches;
  });
  feedback.textContent = found ? "找到 " + found + " 个站点" : "没有找到匹配的站点，试试别的关键词。";
  feedback.hidden = false;
});
handleLocation();
window.addEventListener("hashchange", handleLocation);
directory.classList.add("enhanced");
picker.hidden = false;
search.closest(".find").hidden = false;
