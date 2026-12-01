"use strict";

const storageKey = "design-brief-builder:draft";
const form = document.querySelector("#brief-form");
const output = document.querySelector("#output");
const exampleButton = document.querySelector("#example");
const clearButton = document.querySelector("#clear");
const copyButton = document.querySelector("#copy");
const downloadButton = document.querySelector("#download");
const draftStatus = document.querySelector("#draft-status");
const exportStatus = document.querySelector("#export-status");

const exampleBrief = {
  project: "Spring storefront launch",
  client: "Northline Studio (fictional example)",
  deadline: "18 March",
  objective: "Introduce the new storefront and drive visits during launch week.",
  audience: "Local shoppers looking for independent stationery and gifts.",
  deliverables: "LinkedIn banner, 1584 × 396 px\nInstagram feed graphic, 1080 × 1350 px",
  direction: "Use warm neutrals, strong typography and product photography. Keep the storefront opening date legible on mobile.",
};

function formatBrief(brief) {
  const sections = ["# " + (brief.project || "Design brief")];
  const metadata = [
    brief.client && "**Client or team** · " + brief.client,
    brief.deadline && "**Deadline** · " + brief.deadline,
  ].filter(Boolean);

  if (metadata.length) sections.push(metadata.join("\n\n"));

  const deliverables = brief.deliverables
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^[-*+]\s+/, ""))
    .filter(Boolean)
    .map((line) => "- " + line)
    .join("\n");

  for (const [heading, content] of [
    ["Objective", brief.objective],
    ["Target audience", brief.audience],
    ["Deliverables", deliverables],
    ["Creative direction", brief.direction],
  ]) {
    if (content) sections.push("## " + heading + "\n\n" + content);
  }

  return sections.join("\n\n") + "\n";
}

function render({ save = false } = {}) {
  const draft = Object.fromEntries(new FormData(form));
  const values = Object.fromEntries(
    Object.entries(draft).map(([key, value]) => [key, value.trim()]),
  );
  const hasDraft = Object.values(draft).some(Boolean);
  const hasContent = Object.values(values).some(Boolean);

  output.value = hasContent ? formatBrief(values) : "";
  copyButton.disabled = !hasContent;
  downloadButton.disabled = !hasContent;
  exampleButton.disabled = hasDraft;
  clearButton.disabled = !hasDraft;
  exportStatus.textContent = "";

  if (save) {
    try {
      if (hasDraft) localStorage.setItem(storageKey, JSON.stringify(draft));
      else localStorage.removeItem(storageKey);
    } catch {
      draftStatus.textContent = "Draft storage is unavailable in this browser.";
    }
  }
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const name of Object.keys(exampleBrief)) {
    if (typeof saved?.[name] === "string") form.elements.namedItem(name).value = saved[name];
  }
} catch {
  draftStatus.textContent = "The saved draft could not be loaded.";
}

form.addEventListener("input", () => render({ save: true }));
form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("reset", (event) => {
  event.preventDefault();
  for (const name of Object.keys(exampleBrief)) {
    form.elements.namedItem(name).value = "";
  }
  render({ save: true });
});

exampleButton.addEventListener("click", () => {
  for (const [name, value] of Object.entries(exampleBrief)) {
    form.elements.namedItem(name).value = value;
  }
  render({ save: true });
  form.elements.namedItem("project").focus();
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    exportStatus.textContent = "Markdown copied.";
  } catch {
    output.focus();
    output.select();
    exportStatus.textContent = "Markdown selected. Press Ctrl+C or ⌘C to copy.";
  }
});

downloadButton.addEventListener("click", () => {
  const project = form.elements.namedItem("project").value;
  const slug = project.trim().toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
  const file = new Blob([output.value], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = (slug || "design-brief") + ".md";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  exportStatus.textContent = "Markdown export requested.";
});

render();
