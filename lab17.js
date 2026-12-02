// lab: lab-15
// title: Events
// Copied from the lab page. Keep these header lines and the ===== markers.

// ===== problem 1: simple =====
// Counter buttons (10 pts) — passed in browser
let count = 0;

const countDisplay = document.getElementById("count");
const inc = document.getElementById("inc");
const dec = document.getElementById("dec");
const reset = document.getElementById("reset");

function updateCount() {
  countDisplay.textContent = count;
  dec.disabled = count === 0;
}

inc.addEventListener("click", () => {
  count++;
  updateCount();
});

dec.addEventListener("click", () => {
  if (count > 0) {
    count--;
  }
  updateCount();
});

reset.addEventListener("click", () => {
  count = 0;
  updateCount();
});

updateCount();
// ===== end problem 1 =====

// ===== problem 2: moderate =====
// Star rating (10 pts) — passed in browser
document.getElementById("stars").addEventListener("click", e => {
  const star = e.target.closest(".star");

  if (!star) return;

  const rating = Number(star.dataset.value);

  document.querySelectorAll(".star").forEach(s => {
    s.classList.toggle("on", Number(s.dataset.value) <= rating);
  });

  document.getElementById("rating").textContent = rating + " / 5";
});
// ===== end problem 2 =====

// ===== problem 3: complex =====
// Tag input (10 pts) — passed in browser
const input = document.getElementById("tag");
const tags = document.getElementById("tags");
const countDisplay = document.getElementById("count");

function updateCount() {
  countDisplay.textContent = tags.querySelectorAll(".tag").length;
}

function addTag() {
  const text = input.value.trim().toLowerCase();

  if (text !== "") {
    const existingTags = Array.from(tags.querySelectorAll(".tag"))
      .map(tag => tag.firstChild.textContent.trim());

    if (!existingTags.includes(text)) {
      const span = document.createElement("span");
      span.className = "tag";

      const button = document.createElement("button");
      button.className = "x";
      button.textContent = "×";

      span.append(document.createTextNode(text + " "));
      span.append(button);

      tags.append(span);
    }
  }

  input.value = "";
  updateCount();
}

input.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === ",") {
    if (e.key === ",") {
      e.preventDefault();
    }

    addTag();
  }
});

tags.addEventListener("click", e => {
  const button = e.target.closest(".x");

  if (button) {
    button.closest(".tag").remove();
    updateCount();
  }
});

updateCount();
// ===== end problem 3 =====
