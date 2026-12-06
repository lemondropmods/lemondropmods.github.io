// All mods live here. To add a card, add an object to this array.
// status: "live", "beta", or "soon"
const mods = [
  {
    name: "Language Swap",
    description: "Fixes a Sims 4 stuck in the wrong language. Runs in your browser, nothing is uploaded.",
    status: "live",
    url: "https://lemondropmods.github.io/sims4-language-swap/"
  }
];

const statusLabels = {
  live: "Live",
  beta: "Beta",
  soon: "Coming soon"
};

function makeCard(mod) {
  const li = document.createElement("li");
  li.className = "card";

  const status = document.createElement("span");
  status.className = "status status-" + mod.status;
  status.textContent = statusLabels[mod.status] || mod.status;

  const title = document.createElement("h3");
  title.textContent = mod.name;

  const desc = document.createElement("p");
  desc.textContent = mod.description;

  li.append(status, title, desc);

  if (mod.url) {
    const link = document.createElement("a");
    link.className = "card-link";
    link.href = mod.url;
    link.textContent = "Open " + mod.name;
    li.append(link);
  }

  return li;
}

const list = document.getElementById("cards");
for (const mod of mods) {
  list.append(makeCard(mod));
}
