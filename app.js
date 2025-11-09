const barsEl = document.getElementById("bars");
const sizeEl = document.getElementById("size");
const speedEl = document.getElementById("speed");
const runEl = document.getElementById("run");
const shuffleEl = document.getElementById("shuffle");
const algorithmEl = document.getElementById("algorithm");

const comparisonsEl = document.getElementById("comparisons");
const swapsEl = document.getElementById("swaps");
const statusEl = document.getElementById("status");

let values = [];
let comparisons = 0;
let swaps = 0;
let busy = false;

function randomize(size = Number(sizeEl.value)) {
  values = Array.from({ length: size }, () => Math.floor(Math.random() * 95) + 5);
  comparisons = 0;
  swaps = 0;
  syncStats("Idle");
  draw();
}

function syncStats(status) {
  comparisonsEl.textContent = comparisons;
  swapsEl.textContent = swaps;
  statusEl.textContent = status;
}

function draw(active = [], doneFrom = null) {
  barsEl.innerHTML = "";
  values.forEach((v, i) => {
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = `${v}%`;
    if (active.includes(i)) bar.classList.add("active");
    if (doneFrom !== null && i >= doneFrom) bar.classList.add("done");
    barsEl.appendChild(bar);
  });
}

function delay() {
  const speed = Number(speedEl.value);
  const ms = Math.max(4, 120 - speed);
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function bubbleSort() {
  for (let i = 0; i < values.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < values.length - i - 1; j++) {
      comparisons++;
      if (values[j] > values[j + 1]) {
        [values[j], values[j + 1]] = [values[j + 1], values[j]];
        swaps++;
        swapped = true;
      }
      syncStats("Sorting...");
      draw([j, j + 1], values.length - i);
      await delay();
    }
    if (!swapped) break;
  }
}

async function insertionSort() {
  for (let i = 1; i < values.length; i++) {
    const key = values[i];
    let j = i - 1;
    while (j >= 0 && values[j] > key) {
      comparisons++;
      values[j + 1] = values[j];
      swaps++;
      draw([j, j + 1]);
      syncStats("Sorting...");
      await delay();
      j--;
    }
    if (j >= 0) comparisons++;
    values[j + 1] = key;
    draw([j + 1]);
    syncStats("Sorting...");
    await delay();
  }
}

async function selectionSort() {
  for (let i = 0; i < values.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < values.length; j++) {
      comparisons++;
      if (values[j] < values[min]) min = j;
      draw([min, j], i);
      syncStats("Sorting...");
      await delay();
    }
    if (min !== i) {
      [values[i], values[min]] = [values[min], values[i]];
      swaps++;
    }
    draw([i], i);
    syncStats("Sorting...");
    await delay();
  }
}

async function runSort() {
  if (busy) return;
  busy = true;
  runEl.disabled = true;
  shuffleEl.disabled = true;
  sizeEl.disabled = true;
  algorithmEl.disabled = true;

  comparisons = 0;
  swaps = 0;
  syncStats("Sorting...");

  if (algorithmEl.value === "bubble") await bubbleSort();
  if (algorithmEl.value === "insertion") await insertionSort();
  if (algorithmEl.value === "selection") await selectionSort();

  draw([], 0);
  syncStats("Done");

  runEl.disabled = false;
  shuffleEl.disabled = false;
  sizeEl.disabled = false;
  algorithmEl.disabled = false;
  busy = false;
}

runEl.addEventListener("click", runSort);
shuffleEl.addEventListener("click", () => {
  if (!busy) randomize();
});
sizeEl.addEventListener("input", () => {
  if (!busy) randomize(Number(sizeEl.value));
});

randomize();
