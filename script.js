// Sidebar info. Swap in your real coffee link here.
const profile = {
  pfp: "assets/pfp.png",
  pfpAlt: "A Sim with curly pink hair and freckles, waving",
  intro: "Hi! I make small, friendly mods and tools for The Sims 4. Grab a lemon drop and look around.",
  github: "https://github.com/lemondropmods",
  coffee: "#" // Placeholder, not shown yet: put your coffee link here
};

// GitHub mark (from GitHub's Octicons)
const githubLogo = '<svg viewBox="0 0 16 16" width="36" height="36" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>';

// Wrench icon (from Lucide, ISC license)
const wrenchIcon = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';

// All mods live here. To add one, add an object to this array.
// status: "live", "beta", or "soon"
// video: a YouTube video ID (the part after "v="), or "" for none yet
const mods = [
  {
    id: "language-swap",
    name: "Language Swap",
    blurb: "Fixes a Sims 4 stuck in the wrong language. Runs in your browser, nothing is uploaded.",
    status: "live",
    image: "assets/mods/language-swap.svg",
    imageAlt: "Two speech bubbles: Aa on the left, an arrow, and Яя on the right",
    url: "https://lemondropmods.github.io/sims4-language-swap/",
    description: [
      "Is your Sims 4 stuck in the wrong language? Language Swap makes one small mod file that shows the game in the language you want.",
      "It runs entirely in your browser. Your game files are never uploaded, and it doesn't change your game. Delete the mod file any time to undo everything."
    ],
    steps: [
      "Open Language Swap and choose your game folder: EA Games (Mac) or The Sims 4 (Windows or Steam).",
      "Pick the language your game shows now, and the language you want to see.",
      "Click \"Create and download mod\".",
      "Move the downloaded file into Documents > Electronic Arts > The Sims 4 > Mods.",
      "In the game, go to Game Options > Other and turn on Enable Custom Content and Mods.",
      "Restart the game."
    ],
    video: "",
    links: [
      { label: "Open Language Swap", url: "https://lemondropmods.github.io/sims4-language-swap/" },
      { label: "Source code on GitHub", url: "https://github.com/lemondropmods/sims4-language-swap" }
    ]
  }
];

const statusLabels = {
  live: "Live",
  beta: "Beta",
  soon: "Coming soon"
};

// Small helper to make an element with a class and text.
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) {
    node.className = cls;
  }
  if (text) {
    node.textContent = text;
  }
  return node;
}

function makeStatus(status) {
  return el("span", "status status-" + status, statusLabels[status] || status);
}

function makeImage(mod) {
  const img = el("img", "mod-img");
  img.src = mod.image;
  img.alt = mod.imageAlt;
  img.width = 640;
  img.height = 360;

  // Wrench badge marks custom content, like in the game's catalog.
  const badge = el("span", "cc-badge");
  badge.innerHTML = wrenchIcon;

  const thumb = el("div", "thumb");
  thumb.append(img, badge);
  return thumb;
}

function renderProfile() {
  const box = document.getElementById("profile");
  if (!box) {
    return;
  }

  const pfp = el("img", "pfp");
  pfp.src = profile.pfp;
  pfp.alt = profile.pfpAlt;
  pfp.width = 120;
  pfp.height = 120;

  const intro = el("p", "intro", profile.intro);

  // GitHub logo link. The coffee button is hidden for now.
  const github = el("a", "icon-link");
  github.href = profile.github;
  github.setAttribute("aria-label", "Lemondrop Mods on GitHub");
  github.innerHTML = githubLogo;

  box.append(pfp, intro, github);
}

function makeCard(mod) {
  const card = el("article", "card");

  const body = el("div", "card-body");
  const title = el("h2", "card-title");
  // This link covers the whole card, so the card is one click target.
  const link = el("a", "card-link", mod.name);
  link.href = "mod.html?id=" + encodeURIComponent(mod.id);
  title.append(link);

  body.append(makeStatus(mod.status), title, el("p", "", mod.blurb));
  card.append(makeImage(mod), body);
  return card;
}

function renderFeed() {
  const feed = document.getElementById("feed");
  if (!feed) {
    return;
  }
  for (const mod of mods) {
    feed.append(makeCard(mod));
  }
}

function makeSection(title) {
  const section = el("section", "detail-section");
  section.append(el("h2", "", title));
  return section;
}

function makeVideo(mod) {
  const section = makeSection("Video");
  if (!mod.video) {
    section.append(el("p", "video-empty", "Video coming soon!"));
    return section;
  }
  const wrap = el("div", "video");
  const frame = el("iframe");
  // youtube-nocookie avoids tracking cookies until the video is played.
  frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(mod.video);
  frame.title = mod.name + " video";
  frame.loading = "lazy";
  frame.allow = "encrypted-media; picture-in-picture; fullscreen";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  wrap.append(frame);
  section.append(wrap);
  return section;
}

function renderDetail() {
  const box = document.getElementById("detail");
  if (!box) {
    return;
  }

  const id = new URLSearchParams(location.search).get("id");
  const mod = mods.find((m) => m.id === id);

  if (!mod) {
    box.append(
      el("h1", "", "Mod not found"),
      el("p", "", "That mod doesn't exist (yet!). Head back to see them all.")
    );
    return;
  }

  document.title = mod.name + " | Lemondrop Mods";

  const card = el("article", "card detail");
  const body = el("div", "card-body");

  body.append(makeStatus(mod.status), el("h1", "detail-title", mod.name));

  const about = makeSection("About");
  for (const text of mod.description) {
    about.append(el("p", "", text));
  }

  const install = makeSection("How to install");
  const steps = el("ol", "steps");
  for (const step of mod.steps) {
    steps.append(el("li", "", step));
  }
  install.append(steps);

  const links = makeSection("Links");
  const list = el("ul", "detail-links");
  for (const item of mod.links) {
    const li = el("li");
    const a = el("a", "pill", item.label);
    a.href = item.url;
    li.append(a);
    list.append(li);
  }
  links.append(list);

  body.append(about, install, makeVideo(mod), links);
  card.append(makeImage(mod), body);
  box.append(card);
}

renderProfile();
renderFeed();
renderDetail();
