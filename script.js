const content = {
  stress: {
    kicker: "STRESS & ANXIETY",
    title: "Return to the present",
    intro: "The Bhagavad Gita presents steadiness (sthitaprajña) as a mind that is not tossed about by every success or setback. It does not deny difficulty; it encourages clear and deliberate response.",
    reflection: "<strong>Practice:</strong> Take five slow breaths. Name what is within your control and what is not. Choose one responsible action you can complete today, and allow that to be enough."
  },
  purpose: {
    kicker: "FINDING PURPOSE",
    title: "Discover your dharma",
    intro: "Dharma can mean duty, responsibility, character, or one's deeper calling. The Gita teaches that meaningful action begins with sincere effort and right use of one's abilities, rather than constant comparison with others.",
    reflection: "<strong>Practice:</strong> Write down three things that give you energy, three needs you can meet for others, and one small step that joins them together."
  },
  relationships: {
    kicker: "RELATIONS",
    title: "Lead with compassion",
    intro: "Many Hindu traditions emphasize dharma, friendship, forgiveness, and seeing the interconnectedness of all beings. Compassion includes honesty and appropriate boundaries, not only pleasing others.",
    reflection: "<strong>Practice:</strong> Before responding, pause and ask: Can I be truthful, kind, and useful in the same sentence? Choose the relationship-building response."
  },
  decision: {
    kicker: "MAKING DECISIONS",
    title: "Act with discernment",
    intro: "The Gita discusses discernment (viveka), informed action, and non-attachment to specific outcomes. The Katha Upanishad contrasts the pleasant path with the beneficial path, inviting care rather than impulse.",
    reflection: "<strong>Practice:</strong> Compare choices by three measures: truthfulness, likely harm, and long-term usefulness. Act, then review and learn without harsh self-judgment."
  },
  grief: {
    kicker: "LOSS & GRIEF",
    title: "Honor change and memory",
    intro: "The Gita reflects on impermanence and the enduring nature of consciousness. Such teachings are not meant to minimize grief; they can offer a wider frame in which love and memory remain meaningful.",
    reflection: "<strong>Practice:</strong> Make space for the feeling without demanding it disappear. Speak of or write about the person, place, or chapter you miss. If grief feels overwhelming or persistent, seek support from a trusted person or professional."
  },
  anger: {
    kicker: "ANGER & CONFLICT",
    title: "Create a pause",
    intro: "The Gita cautions that anger can cloud judgment and disturb discernment. In many yogic traditions, awareness and restraint help transform a reactive impulse into a considered response.",
    reflection: "<strong>Practice:</strong> When angry, leave a safe situation or postpone the reply. Breathe, identify the need beneath the anger, and return with a clear statement beginning with “I.”"
  },
  gita: {
    kicker: "BHAGAVAD GITA",
    title: "The conversation on the field",
    intro: "The Bhagavad Gita is a dialogue between Krishna and Arjuna set before a great battle. Arjuna is torn by duty and attachment; his conversation explores action, knowledge, devotion, and inner steadiness.",
    reflection: "<strong>Core themes:</strong> Karma-yoga—right action without controlling every outcome; self-knowledge; equanimity; discipline; and loving devotion. Its 18 chapters invite reflection rather than blind conformity."
  },
  upanishads: {
    kicker: "UPANISHADS",
    title: "Inquiries into reality",
    intro: "The Upanishads are spiritual-philosophical works in Hindu traditions that ask what the self is, how knowledge arises, and how reality may be understood beyond surface appearances.",
    reflection: "<strong>Core themes:</strong> Atman and Brahman, inquiry, meditation, liberation (moksha), the limits of ordinary knowledge, and the relationship between inner and outer experience."
  },
  vedas: {
    kicker: "THE VEDAS",
    title: "The ancient sacred corpus",
    intro: "The Vedas—Rig, Yajur, Sama, and Atharva—are foundational sacred literature that include hymns, ritual material, cosmological reflection, chants, and philosophical insight.",
    reflection: "<strong>How to approach them:</strong> Understand that the corpus is vast and historically layered. Oral tradition, commentary, and different Hindu schools offer many ways of interpreting it."
  }
};

const modal = document.getElementById("contentModal");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalIntro = document.getElementById("modalIntro");
const modalReflection = document.getElementById("modalReflection");

function openContent(key) {
  const item = content[key];
  if (!item) return;
  modalKicker.textContent = item.kicker;
  modalTitle.textContent = item.title;
  modalIntro.textContent = item.intro;
  modalReflection.innerHTML = item.reflection;
  modal.showModal();
}

document.querySelectorAll(".problem-card").forEach((card) => {
  card.addEventListener("click", () => openContent(card.dataset.topic));
});

document.querySelectorAll(".learn-more").forEach((button) => {
  button.addEventListener("click", () => openContent(button.dataset.scripture));
});

document.querySelectorAll(".modal-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const searchModal = document.getElementById("searchModal");
const searchToggle = document.getElementById("searchToggle");
const searchInput = document.getElementById("siteSearch");
const searchResults = document.getElementById("searchResults");

searchToggle.addEventListener("click", () => {
  searchModal.showModal();
  setTimeout(() => searchInput.focus(), 50);
});

function renderSearchResults(query) {
  const normalized = query.trim().toLowerCase();
  searchResults.replaceChildren();
  if (!normalized) return;

  const matches = Object.entries(content).filter(([, item]) => {
    return `${item.kicker} ${item.title} ${item.intro} ${item.reflection}`
      .toLowerCase()
      .includes(normalized);
  });

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.textContent = "No guidance found. Try another term.";
    searchResults.appendChild(empty);
    return;
  }

  matches.slice(0, 6).forEach(([key, item]) => {
    const button = document.createElement("button");
    button.className = "search-result";
    button.innerHTML = `<strong>${item.title}</strong><small>${item.kicker}</small>`;
    button.addEventListener("click", () => {
      searchModal.close();
      openContent(key);
    });
    searchResults.appendChild(button);
  });
}

searchInput.addEventListener("input", (event) => renderSearchResults(event.target.value));

const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];

const observer = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navAnchors.forEach((anchor) => {
    anchor.classList.toggle("active", anchor.getAttribute("href") === `#${visible.target.id}`);
  });
}, { rootMargin: "-30% 0px -55%", threshold: [0.05, 0.25, 0.5] });

sections.forEach((section) => observer.observe(section));
