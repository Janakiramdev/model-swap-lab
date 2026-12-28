import { askOnce } from "@model-swap-lab/core";
import history from "./data/probe-history.json";

type ProbeResult = { requested: string; served: string };

const MODELS = history.runs[0].results.map((r) => r.requested);

function addRow(tbody: HTMLTableSectionElement, requested: string, served: string) {
  const row = tbody.insertRow();
  row.insertCell().textContent = requested;
  const cell = row.insertCell();
  cell.textContent = served;
  if (served !== requested) row.classList.add("changed");
  return cell;
}

// ---- Demo results (no key needed) ----
const dateSelect = document.querySelector<HTMLSelectElement>("#date")!;
const demo = document.querySelector<HTMLTableSectionElement>("#demo")!;

const runs = [...history.runs].sort((a, b) => b.date.localeCompare(a.date)); // newest first
for (const run of runs) dateSelect.add(new Option(run.date, run.date));

function showRun(date: string) {
  demo.replaceChildren();
  const run = runs.find((r) => r.date === date);
  for (const r of run?.results ?? []) addRow(demo, r.requested, r.served);
}
dateSelect.addEventListener("change", () => showRun(dateSelect.value));
showRun(runs[0].date);

// ---- Live check (user's own key) ----
const keyInput = document.querySelector<HTMLInputElement>("#key")!;
const button = document.querySelector<HTMLButtonElement>("#run")!;
const status = document.querySelector<HTMLParagraphElement>("#status")!;
const results = document.querySelector<HTMLTableSectionElement>("#results")!;

button.addEventListener("click", async () => {
  const apiKey = keyInput.value.trim();
  if (!apiKey) {
    status.textContent = "Please enter your API key.";
    return;
  }
  button.disabled = true;
  results.replaceChildren();
  status.textContent = "Checking…";

  for (const model of MODELS) {
    const cell = addRow(results, model, "…");
    try {
      const result = await askOnce(apiKey, model, "Reply with OK.");
      const served = result.modelVersion ?? "unknown";
      cell.textContent = served;
      cell.parentElement!.classList.toggle("changed", served !== model);
    } catch (err) {
      cell.textContent = `Error: ${(err as Error).message}`;
    }
  }
  status.textContent = `Checked on ${new Date().toLocaleString()}`;
  button.disabled = false;
});