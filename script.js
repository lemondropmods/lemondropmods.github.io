// Sidebar info.
const profile = {
  pfp: "assets/pfp.png",
  pfpAlt: "A Sim with curly pink hair and freckles, waving",
  greeting: "Sul Sul! ♡",
  intro: "Welcome to Lemondrop Mods! I am a part time Sims 4 modder and a full time player.",
  // Text links. Add more here once they have real URLs.
  socials: [
    { label: "GitHub", url: "https://github.com/lemondropmods" }
  ],
  coffee: "#" // Placeholder, not shown yet: put your coffee link here
};

// All mods live here. Newest first: the first one shows as "Latest release".
// category: shown under the entry and listed in the sidebar
// status: "live", "beta", or "soon" (only non-live ones are shown)
// video: a YouTube video ID (the part after "v="), a local .mp4 path, or "" to hide it
// poster: optional still image shown before a local video plays
// tags: optional short labels shown after the category
// action: optional label for the url link (default "Open tool →")
const mods = [
  {
    id: "secret-parentage",
    name: "Secret Parentage",
    blurb: "A child born from an affair grows up believing their parent's spouse is their parent, until the truth comes out when they become a teen.",
    category: "Gameplay",
    tags: ["Script mod", "Base game only"],
    status: "live",
    image: "assets/secret_parentage_thumb.png",
    imageAlt: "Secret Parentage: a Sim with curly pink hair covers their face in tears, while a blonde Sim and a red-haired Sim argue on the other side of a yellow lightning bolt",
    url: "https://lemondropmods.github.io/sims4-secret-parentage/",
    action: "Visit mod page →",
    description: [
      "A child born from an affair grows up believing their parent's spouse is their parent, until the truth comes out when they become a teen.",
      "This is a script mod. It works with the base game, no packs needed."
    ],
    steps: [
      "Download SecretParentage.ts4script.",
      "Move it into Documents > Electronic Arts > The Sims 4 > Mods. Script mods can go at most one folder deep inside Mods.",
      "In the game, go to Game Options > Other and turn on Enable Custom Content and Mods and Script Mods Allowed.",
      "Restart the game."
    ],
    video: "",
    links: [
      { label: "Download SecretParentage.ts4script", url: "https://github.com/lemondropmods/sims4-secret-parentage/releases/latest/download/SecretParentage.ts4script" },
      { label: "Mod page", url: "https://lemondropmods.github.io/sims4-secret-parentage/" }
    ]
  },
  {
    id: "language-swap",
    name: "Language Swap",
    blurb: "Fix a game stuck in the wrong language, right in your browser. No uploads required.",
    category: "Utilities",
    status: "live",
    image: "assets/language_swap_thumb.png",
    imageAlt: "Language Swap: a Sim with curly pink hair lying on a colorful bed, typing on a laptop",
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
    video: "assets/language_swap_tut_web.mp4",
    poster: "assets/language_swap_tut_poster.jpg",
    links: [
      { label: "Open Language Swap", url: "https://lemondropmods.github.io/sims4-language-swap/" },
      { label: "Source code on GitHub", url: "https://github.com/lemondropmods/sims4-language-swap" }
    ]
  }
];

const statusLabels = {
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

function link(text, url, cls) {
  const a = el("a", cls, text);
  a.href = url;
  return a;
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function detailUrl(mod) {
  return "mod.html?id=" + encodeURIComponent(mod.id);
}

function makeImage(mod) {
  const img = el("img", "thumb");
  img.src = mod.image;
  img.alt = mod.imageAlt;
  img.width = 640;
  img.height = 360;
  return img;
}

// "Gameplay · Script mod · Beta"
function makeMeta(mod) {
  let text = mod.category;
  if (mod.tags) {
    text += " · " + mod.tags.join(" · ");
  }
  if (statusLabels[mod.status]) {
    text += " · " + statusLabels[mod.status];
  }
  return el("p", "meta", text);
}

// Unique categories, in the order they first appear.
function categories() {
  const names = [];
  for (const mod of mods) {
    if (!names.includes(mod.category)) {
      names.push(mod.category);
    }
  }
  return names;
}

function renderProfile() {
  const box = document.getElementById("about");
  if (!box) {
    return;
  }

  const pfp = el("img", "pfp");
  pfp.src = profile.pfp;
  pfp.alt = profile.pfpAlt;
  pfp.width = 240;
  pfp.height = 240;

  const text = el("div", "about-text");
  text.append(el("h2", "side-heading", profile.greeting), el("p", "intro", profile.intro));

  const socials = el("ul", "socials");
  for (const item of profile.socials) {
    const li = el("li");
    li.append(link(item.label, item.url));
    socials.append(li);
  }
  text.append(socials);

  box.append(pfp, text);

  // Browse by category
  const browse = document.getElementById("browse");
  if (!browse) {
    return;
  }
  const list = el("ul", "browse-list");
  const all = el("li");
  all.append(link("All creations", "./#creations"));
  list.append(all);
  for (const name of categories()) {
    const li = el("li");
    li.append(link(name, "./?category=" + slug(name) + "#creations"));
    list.append(li);
  }
  browse.append(el("h2", "side-heading", "Browse"), list);
}

function makeEntry(mod) {
  const entry = el("article", "entry");

  // The picture and title both open the detail page.
  // The picture link is skipped by Tab so each entry has one stop.
  const pic = link("", detailUrl(mod), "thumb-link");
  pic.tabIndex = -1;
  pic.append(makeImage(mod));

  const title = el("h3", "entry-title");
  title.append(link(mod.name, detailUrl(mod)));

  entry.append(pic, title, el("p", "entry-blurb", mod.blurb));

  if (mod.url) {
    const open = link(mod.action || "Open tool →", mod.url, "action");
    open.setAttribute("aria-label", "Open " + mod.name);
    const p = el("p");
    p.append(open);
    entry.append(p);
  }

  entry.append(makeMeta(mod));
  return entry;
}

function renderFeed() {
  const feed = document.getElementById("creations");
  if (!feed) {
    return;
  }

  // ?category=utilities shows just that category.
  const wanted = new URLSearchParams(location.search).get("category");
  const name = categories().find((c) => slug(c) === wanted);

  if (name) {
    feed.append(el("h2", "section-heading", name));
    for (const mod of mods) {
      if (mod.category === name) {
        feed.append(makeEntry(mod));
      }
    }
    return;
  }

  feed.append(el("h2", "section-heading", "Latest release"), makeEntry(mods[0]));
  if (mods.length > 1) {
    feed.append(el("h2", "section-heading", "More creations"));
    for (const mod of mods.slice(1)) {
      feed.append(makeEntry(mod));
    }
  }
}

function makeSection(title) {
  const section = el("section", "detail-section");
  section.append(el("h2", "section-heading", title));
  return section;
}

function makeVideo(mod) {
  const section = makeSection("Video");
  const wrap = el("div", "video");

  // Local file: use the browser's own player.
  if (mod.video.endsWith(".mp4")) {
    const player = el("video");
    player.src = mod.video;
    player.controls = true;
    player.preload = "metadata";
    player.playsInline = true;
    if (mod.poster) {
      player.poster = mod.poster;
    }
    player.setAttribute("aria-label", mod.name + " video tutorial");
    wrap.append(player);
    section.append(wrap);
    return section;
  }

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
      el("h1", "detail-title", "Creation not found"),
      el("p", "", "That one doesn't exist (yet!). Head back to see them all.")
    );
    return;
  }

  document.title = mod.name + " | lemondrop mods";

  box.append(makeImage(mod), el("h1", "detail-title", mod.name), makeMeta(mod));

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
    li.append(link(item.label + " →", item.url));
    list.append(li);
  }
  links.append(list);

  box.append(about, install);
  if (mod.video) {
    box.append(makeVideo(mod));
  }
  box.append(links);
}

renderProfile();
renderFeed();
renderDetail();
