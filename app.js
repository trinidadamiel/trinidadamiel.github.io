const WORK_ITEMS = [
  {
    id: "kameleoon",
    title: "Kameleoon",
    scope: "B2B SaaS · AI Experimentation & CRO · North America Mid-Market E-Commerce",
    date: "2026-12-13",
    status: "In progress",
    active: true,
    summary:
      "Designed an outbound pipeline around live HTML script detection (Optimizely, VWO, AB Tasty, Adobe Target) paired with free PageSpeed checks before spending paid credits on job-board signals, routed into HubSpot custom properties and lead tiers.",
    steps: [
      {
        name: "Live HTML script detection",
        detail: "Inspect account storefronts directly for Optimizely, VWO, AB Tasty, and Adobe Target snippets before touching paid enrichment."
      },
      {
        name: "Free PageSpeed pre-filter",
        detail: "Run automated PageSpeed checks as a zero-credit gate so paid job-board signals only run on accounts that clear technical fit."
      },
      {
        name: "HubSpot scoring and routing",
        detail: "Write signal outputs to HubSpot custom properties and assign lead tiers so reps focus on active mid-market e-commerce buyers."
      }
    ],
    tags: ["HTML Tech Detection", "PageSpeed Gate", "HubSpot Scoring"]
  },
  {
    id: "muck-rack",
    title: "Muck Rack",
    scope: "B2B SaaS · PR & Media Intelligence · US & Canada PR Agencies",
    date: "2026-12-07",
    status: "Completed",
    active: false,
    summary:
      "Isolated a finite agency target market instead of pulling noisy Apollo industry filters, detected internal PR tools through live job descriptions, and structured a low-friction 10-journalist comparison offer.",
    steps: [
      {
        name: "Finite agency SOM",
        detail: "Built a bounded list of US and Canada PR agencies instead of relying on broad Apollo industry tags that mix unrelated firms."
      },
      {
        name: "Job-description tool signals",
        detail: "Parsed open PR roles to spot existing media monitoring tools and active team workflows from public hiring text."
      },
      {
        name: "Low-friction offer design",
        detail: "Paired verified signals with a concrete 10-journalist comparison offer rather than a generic discovery call ask."
      }
    ],
    tags: ["Finite SOM", "Job-Desc Signals", "Offer Design"]
  },
  {
    id: "vanta",
    title: "Vanta",
    scope: "B2B SaaS · Security Compliance · Seed & Series A Startups",
    date: "2026-12-05",
    status: "Completed",
    active: false,
    summary:
      "Mapped TAM, SAM, and SOM for early-stage software teams hitting enterprise security questionnaires, separating fit criteria from timing signals so outreach only fires when compliance urgency is real.",
    steps: [
      {
        name: "TAM, SAM, and SOM mapping",
        detail: "Scoped early-stage Seed and Series A software companies selling into enterprise buyers that require formal security reviews."
      },
      {
        name: "Fit separated from timing",
        detail: "Split static company fit from live compliance urgency signals so reps do not pitch teams too early."
      },
      {
        name: "Two-table Clay architecture",
        detail: "Structured company qualification and contact enrichment across two Clay tables to keep credit spend controlled."
      }
    ],
    tags: ["TAM / SAM / SOM", "Fit vs. Timing", "Two-Table Clay"]
  },
  {
    id: "jobber",
    title: "Jobber",
    scope: "Vertical SaaS · Home Services · HVAC Operators in Austin, TX",
    date: "2026-12-05",
    status: "Completed",
    active: false,
    summary:
      "Sourced local trade operators outside standard B2B databases using Google Maps and public web checks, filtering out solo trucks and commercial contractors before contact enrichment.",
    steps: [
      {
        name: "Off-database local sourcing",
        detail: "Pulled Austin, TX HVAC operators from Google Maps and public web pages where traditional B2B databases have poor coverage."
      },
      {
        name: "Strict anti-ICP rules",
        detail: "Filtered out single-truck solo operators and commercial-only contractors before spending credits on contact lookups."
      },
      {
        name: "Operator-grounded cold copy",
        detail: "Wrote plain, direct outreach tied to verified residential fleet details rather than generic SaaS templates."
      }
    ],
    tags: ["Local Sourcing", "Anti-ICP Rules", "Cold Copy"]
  }
];

const NOTE_ITEMS = [
  {
    id: "evidence-before-enrichment",
    title: "Evidence before enrichment",
    scope: "Build Principle · ICP & Anti-ICP",
    status: "Note",
    summary:
      "Pull public pricing, customer stories, job posts, and competitor reviews first so the ICP and anti-ICP come from real buyers rather than guesses.",
    principle:
      "Start by hand on five real companies to prove what separates a buyer from a dead lead, then automate only the checks that change what a rep does.",
    tags: ["Public Evidence", "ICP Diagnosis", "Manual First"]
  },
  {
    id: "free-gates-before-paid-credits",
    title: "Free gates before paid credits",
    scope: "Build Principle · Waterfall Economics",
    status: "Note",
    summary:
      "Run domain checks, HTML script detection, and public APIs before touching paid contact waterfalls so every Clay or Apollo credit lands on qualified accounts.",
    principle:
      "Cheap automation sends more bad emails faster. Free technical and web gates cut bad accounts early so paid enrichment stays focused on real fits.",
    tags: ["Zero-Credit Gates", "HTML Checks", "Clay Waterfalls"]
  },
  {
    id: "signal-tied-copy",
    title: "Signal-tied copy in plain words",
    scope: "Build Principle · Outbound Messaging",
    status: "Note",
    summary:
      "Tie every opening line to a verifiable fact on the company site or hiring feed, paired with a concrete low-friction offer instead of a generic meeting ask.",
    principle:
      "Plain language built around one real observation earns attention faster than fake personalization. Give the buyer a small, useful next step.",
    tags: ["Verifiable Facts", "Offer Design", "Plain Writing"]
  }
];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hasFinePointer = window.matchMedia("(pointer: fine)");

/* 1. Morphing Detail Sheet (<dialog> + View Transitions with WAAPI FLIP fallback) */
const dialog = document.getElementById("detail-sheet");
const sheetTitle = document.getElementById("sheet-title");
const sheetScope = document.getElementById("sheet-scope");
const sheetDate = document.getElementById("sheet-date");
const sheetStatus = document.getElementById("sheet-status");
const sheetBody = document.getElementById("sheet-body");
const sheetCounter = document.getElementById("sheet-counter");
const prevBtn = dialog?.querySelector("[data-sheet-prev]");
const nextBtn = dialog?.querySelector("[data-sheet-next]");
const closeBtn = dialog?.querySelector("[data-sheet-close]");

let activeCollection = WORK_ITEMS;
let activeIndex = 0;
let lastTriggerEl = null;

function renderSheetContent(collection, index) {
  const item = collection[index];
  if (!item) return;

  sheetTitle.textContent = item.title;
  sheetScope.textContent = item.scope;
  if (sheetDate) {
    sheetDate.textContent = item.date || "";
    sheetDate.hidden = !item.date;
  }
  sheetStatus.textContent = item.status;
  sheetStatus.className = item.active ? "status-badge status-active" : "status-badge";
  sheetCounter.textContent = `${index + 1} / ${collection.length}`;

  sheetBody.innerHTML = "";

  const lead = document.createElement("p");
  lead.className = "sheet-lead";
  lead.textContent = item.summary;
  sheetBody.appendChild(lead);

  if (item.steps) {
    const diagram = document.createElement("div");
    diagram.className = "sheet-diagram";
    item.steps.forEach((step, idx) => {
      const row = document.createElement("div");
      row.className = "sheet-diagram-row";

      const num = document.createElement("span");
      num.className = "sheet-step-index";
      num.textContent = `${idx + 1}.`;

      const text = document.createElement("div");
      text.className = "sheet-step-text";

      const heading = document.createElement("strong");
      heading.textContent = step.name;

      const desc = document.createElement("span");
      desc.textContent = step.detail;

      text.append(heading, desc);
      row.append(num, text);
      diagram.appendChild(row);
    });
    sheetBody.appendChild(diagram);
  }

  if (item.principle) {
    const box = document.createElement("div");
    box.className = "sheet-note-box";
    box.textContent = item.principle;
    sheetBody.appendChild(box);
  }

  if (item.tags?.length) {
    const tagWrap = document.createElement("div");
    tagWrap.className = "sheet-tags";
    item.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "sheet-tag";
      span.textContent = tag;
      tagWrap.appendChild(span);
    });
    sheetBody.appendChild(tagWrap);
  }
}

function animateFlipOpen(triggerEl) {
  if (!dialog || !triggerEl || prefersReducedMotion.matches) return;
  const from = triggerEl.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  if (!from.width || !to.width) return;

  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const sx = Math.max(0.75, Math.min(1, from.width / to.width));
  const sy = Math.max(0.75, Math.min(1, from.height / to.height));

  dialog.animate(
    [
      { opacity: 0, transform: `translate3d(${dx * 0.35}px, ${dy * 0.35}px, 0) scale(${sx}, ${sy})` },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1)" }
    ],
    { duration: 300, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
  );
}

function openSheet(type, id, triggerEl) {
  if (!dialog) return;
  const collection = type === "note" ? NOTE_ITEMS : WORK_ITEMS;
  const index = collection.findIndex((item) => item.id === id);
  if (index === -1) return;

  activeCollection = collection;
  activeIndex = index;
  lastTriggerEl = triggerEl;

  const show = () => {
    renderSheetContent(activeCollection, activeIndex);
    if (!dialog.open) {
      dialog.showModal();
      document.body.classList.add("sheet-open");
    }
  };

  if (typeof document.startViewTransition === "function" && !prefersReducedMotion.matches && triggerEl) {
    triggerEl.style.viewTransitionName = "active-sheet";
    const transition = document.startViewTransition(() => {
      triggerEl.style.viewTransitionName = "";
      dialog.style.viewTransitionName = "active-sheet";
      show();
    });
    transition.finished.finally(() => {
      dialog.style.viewTransitionName = "";
      triggerEl.style.viewTransitionName = "";
    });
  } else {
    show();
    animateFlipOpen(triggerEl);
  }
}

function finishClose() {
  if (dialog?.open) {
    dialog.close();
  }
  document.body.classList.remove("sheet-open");
  if (lastTriggerEl && document.contains(lastTriggerEl)) {
    lastTriggerEl.focus({ preventScroll: true });
  }
}

function closeSheet() {
  if (!dialog?.open) return;

  if (
    typeof document.startViewTransition === "function" &&
    !prefersReducedMotion.matches &&
    lastTriggerEl &&
    document.contains(lastTriggerEl)
  ) {
    dialog.style.viewTransitionName = "active-sheet";
    const transition = document.startViewTransition(() => {
      dialog.style.viewTransitionName = "";
      lastTriggerEl.style.viewTransitionName = "active-sheet";
      dialog.close();
      document.body.classList.remove("sheet-open");
    });
    transition.finished.finally(() => {
      if (lastTriggerEl) {
        lastTriggerEl.style.viewTransitionName = "";
        lastTriggerEl.focus({ preventScroll: true });
      }
    });
  } else if (!prefersReducedMotion.matches) {
    const anim = dialog.animate(
      [
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
        { opacity: 0, transform: "translate3d(0, 8px, 0) scale(0.97)" }
      ],
      { duration: 180, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    );
    anim.finished.finally(finishClose);
  } else {
    finishClose();
  }
}

function stepSheet(delta) {
  if (!dialog?.open) return;
  activeIndex = (activeIndex + delta + activeCollection.length) % activeCollection.length;
  renderSheetContent(activeCollection, activeIndex);
  const targetId = activeCollection[activeIndex].id;
  const matchingTrigger = document.querySelector(`[data-item-id="${targetId}"]`);
  if (matchingTrigger) {
    lastTriggerEl = matchingTrigger;
  }
}

document.querySelectorAll("[data-sheet-trigger]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openSheet(trigger.dataset.sheetTrigger, trigger.dataset.itemId, trigger);
  });
});

closeBtn?.addEventListener("click", closeSheet);
prevBtn?.addEventListener("click", () => stepSheet(-1));
nextBtn?.addEventListener("click", () => stepSheet(1));

dialog?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeSheet();
});

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) {
    closeSheet();
  }
});

document.addEventListener("keydown", (event) => {
  if (!dialog?.open) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    stepSheet(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    stepSheet(1);
  }
});

/* 2. Sliding Hover & Focus Highlight for Notes / Teardowns */
const slidingList = document.querySelector("[data-sliding-list]");
if (slidingList) {
  const highlight = slidingList.querySelector(".notes-highlight");
  const rows = slidingList.querySelectorAll(".note-row");

  const moveHighlight = (row) => {
    if (!highlight || !row) return;
    const top = row.offsetTop;
    const height = row.offsetHeight;
    highlight.style.height = `${height}px`;
    highlight.style.transform = `translate3d(0, ${top}px, 0)`;
    highlight.classList.add("is-visible");
  };

  const hideHighlight = () => {
    highlight?.classList.remove("is-visible");
  };

  rows.forEach((row) => {
    row.addEventListener("pointerenter", () => moveHighlight(row));
    row.addEventListener("focus", () => moveHighlight(row));
  });

  slidingList.addEventListener("pointerleave", hideHighlight);
  slidingList.addEventListener("focusout", (event) => {
    if (!slidingList.contains(event.relatedTarget)) {
      hideHighlight();
    }
  });
}

/* 3. Magnetic Connect Pills (fine pointer + non-reduced-motion only, max +-6px) */
const MAX_PULL = 6;

document.querySelectorAll("[data-magnetic]").forEach((pill) => {
  pill.addEventListener("pointermove", (event) => {
    if (!hasFinePointer.matches || prefersReducedMotion.matches) return;
    const rect = pill.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    const tx = Math.max(-MAX_PULL, Math.min(MAX_PULL, relX * MAX_PULL * 2));
    const ty = Math.max(-MAX_PULL, Math.min(MAX_PULL, relY * MAX_PULL * 2));
    pill.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
  });

  const reset = () => {
    pill.style.transform = "";
  };

  pill.addEventListener("pointerleave", reset);
  pill.addEventListener("pointercancel", reset);
});

/* 4. Copy Email Pill with instant accessible feedback */
const copyBtn = document.querySelector("[data-copy-email]");
const copyStatus = document.getElementById("copy-status");

if (copyBtn) {
  let resetTimer;
  const label = copyBtn.querySelector(".copy-label");

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("input");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }

    copyBtn.classList.add("is-copied");
    if (label) label.textContent = "Copied";
    if (copyStatus) copyStatus.textContent = "Email address copied to clipboard.";

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      copyBtn.classList.remove("is-copied");
      if (label) label.textContent = "Copy email";
      if (copyStatus) copyStatus.textContent = "";
    }, 2200);
  });
}
