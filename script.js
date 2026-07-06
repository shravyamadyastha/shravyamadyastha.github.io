// ---------------------------------------------------------------------------
// PROJECT DATA
// Add new projects here — each one auto-renders as a card in the grid.
// category: "hardware" | "software" | "research"
// ---------------------------------------------------------------------------
const PROJECTS = [
  {
    sheet: "SHEET 01",
    title: "LockBox — 3D Printed Engineering Toy",
    category: "hardware",
    tag: "HARDWARE",
    date: "Oct 2025 – Dec 2025",
    description: "A mechanical puzzle box designed in Onshape and 3D printed on a Bambu Lab printer, combining a locking mechanism with a basic electrical circuit. Built to give kids a more hands-on, mechanically engaging alternative to typical toys, and delivered with a technical paper walking through the design process.",
    tools: "Onshape · Bambu Lab · 3D printing"
  },
  {
    sheet: "SHEET 02",
    title: "Rocket Structural Components",
    category: "hardware",
    tag: "HARDWARE",
    date: "Sep 2025 – Current",
    description: "Ongoing manufacturing work with the Rutgers Rocket Propulsion Lab: finishing and assembling composite body tubes and couplers to competition tolerances, and modeling parts in SolidWorks ahead of the shop floor.",
    tools: "SolidWorks · Composite layup & finishing"
  },
  {
    sheet: "SHEET 03",
    title: "Self-Watering Plant Pot",
    category: "hardware",
    tag: "HARDWARE",
    date: "Sep 2024 – Jun 2025",
    description: "A moisture-sensing pot built to solve inconsistent watering, using Arduino and Raspberry Pi boards to trigger water release automatically once soil moisture drops below a threshold. Led a small team from problem statement through working prototype.",
    tools: "Arduino · Raspberry Pi · Circuit design"
  },
  {
    sheet: "SHEET 04",
    title: "Satellite Tracker",
    category: "software",
    tag: "SOFTWARE",
    date: "Dec 2025 – Jan 2025",
    description: "Pulls real orbital element data from Celestrak and plots live satellite position on a polar coordinate view, alongside a second visualization for ground-track context. Built to understand how real-world orbital tracking actually works, past the theory.",
    tools: "Python · Skyfield · NumPy · Matplotlib"
  },
  {
    sheet: "SHEET 05",
    title: "Solar System Visualizer",
    category: "software",
    tag: "SOFTWARE",
    date: "Dec 2025 – Jan 2025",
    description: "A 2D and 3D planetary orbit visualizer built to make solar-system scale actually legible — most reference diagrams distort it badly. Distances are computed and displayed in astronomical units for an accurate sense of scale.",
    tools: "Python · Matplotlib"
  },
  {
    sheet: "SHEET 06",
    title: "Aircraft Performance Tracker",
    category: "software",
    tag: "SOFTWARE",
    date: "Dec 2025 – Jan 2025",
    description: "A Python analysis tool for visualizing basic aircraft performance metrics, with automated tests built in to catch errors quickly and keep the tool reliable as it grows.",
    tools: "Python · Matplotlib · Automated testing"
  },
  {
    sheet: "SHEET 07",
    title: "Mars Human Mission Simulation",
    category: "research",
    tag: "RESEARCH",
    date: "May 2023 – Jan 2025",
    description: "A systems-level look at a human Mars mission, researched using NASA data and focused on entry, descent, and landing along with what sustained human presence would actually require. Presented findings and a base mission plan to 30+ students.",
    tools: "NASA mission data · Systems research"
  },
  {
    sheet: "SHEET 08",
    title: "Black Holes, Gravitational Waves & the Early Universe",
    category: "research",
    tag: "RESEARCH",
    date: "Aug 2023 – Jun 2025",
    description: "A long-form research paper drawing together astrophysics texts, papers, and lectures on black hole formation and gravitational waves, written to trace a clear line of reasoning through a genuinely difficult set of sources.",
    tools: "Technical research & writing"
  }
];

// ---------------------------------------------------------------------------
// RENDER
// ---------------------------------------------------------------------------
const grid = document.getElementById("project-grid");

function renderProjects(filter) {
  grid.innerHTML = "";
  const items = filter === "all" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  items.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.style.transitionDelay = `${i * 40}ms`;

    card.innerHTML = `
      <div class="project-card__head">
        <span class="project-card__sheet">${p.sheet} · ${p.date}</span>
        <span class="project-card__tag">${p.tag}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-card__tools">${p.tools}</div>
    `;
    grid.appendChild(card);
  });

  // trigger reveal
  requestAnimationFrame(() => {
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.add("is-visible");
    });
  });
}

renderProjects("all");

// ---------------------------------------------------------------------------
// FILTER TABS
// ---------------------------------------------------------------------------
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

// ---------------------------------------------------------------------------
// SCROLL REVEAL for timeline entries
// ---------------------------------------------------------------------------
const revealTargets = document.querySelectorAll(".tl-entry");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(16px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  observer.observe(el);
});
