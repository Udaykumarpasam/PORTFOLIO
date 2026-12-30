const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const projectData = {
  password: {
    category: "WEB SECURITY / PROJECT 001",
    title: "Password Strength Analyzer",
    intro: "A browser-based tool designed to help users understand password strength through transparent checks and actionable feedback.",
    details: [
      ["What was the project?", "A client-side password analysis tool built with HTML, CSS and JavaScript. It evaluates password characteristics and displays a strength score, requirement checks and improvement suggestions."],
      ["Why build it?", "To turn password security concepts into a practical tool and better understand how length, character variety and predictable patterns affect password quality."],
      ["Objective", "Provide understandable feedback without sending the password to a backend server."],
      ["Tools & technologies", "HTML5, CSS3, JavaScript and regular expressions (Regex)."],
      ["What was implemented?", "Checks for length, uppercase and lowercase letters, numbers, special characters, common-password patterns, repeated characters and sequential patterns. Added a responsive dark interface, colour-coded strength indicators, score, visibility control and reset behaviour."],
      ["Skills developed", "JavaScript DOM handling, string checks, regular expressions, UI feedback, input handling and basic web security awareness."],
      ["Outcome & testing", "The tool runs in the browser. Input handling, password visibility, reset functionality and basic XSS protection were tested across five security test cases."],
      ["Real-world relevance", "Demonstrates user-facing security awareness and how password policy guidance can be translated into understandable feedback. It is an educational checker, not a guarantee that a password is unguessable."]
    ],
    evidence: ["GitHub repository — link to be added", "Screenshots — to be added", "Write-up — to be added", "Demo — to be added", "Technical documentation — to be added"]
  },
  network: {
    category: "NETWORK SECURITY / PROJECT 002",
    title: "Network Traffic Analyzer",
    intro: "A Python-based packet monitoring project for observing live network activity, summarising protocols and recording basic alerts in a controlled local environment.",
    details: [
      ["What was the project?", "A network traffic analyser using Scapy to capture and inspect packets, calculate traffic statistics and record security alert information in CSV files."],
      ["Why build it?", "To gain practical experience with packet-level network activity and connect networking concepts with the type of telemetry a security analyst may investigate."],
      ["Objective", "Observe traffic, identify key packet attributes and protocol distribution, and flag unusual activity for further review."],
      ["Tools & technologies", "Python, Scapy, Wireshark and CSV. Tested in a controlled Windows 11 environment."],
      ["What was implemented?", "Packet capture and inspection; source and destination IPs; timestamps; packet sizes; TCP, UDP, ICMP and DNS protocol tracking; total packet and data-volume statistics; top-five active IPs; basic unusual-activity and unencrypted HTTP alerts; CSV export."],
      ["Skills developed", "Packet inspection, protocol awareness, Python scripting, traffic statistics, alert threshold testing, CSV logging and troubleshooting."],
      ["Outcome & testing", "Packet capture and protocol statistics were exercised. High-activity alert triggering, saving security alerts to CSV and threshold restoration were tested."],
      ["Real-world relevance", "Relates to network visibility and initial triage: understanding what is communicating, which protocols are involved and when traffic patterns may deserve closer investigation. Alerts are basic indicators, not a production IDS."]
    ],
    evidence: ["GitHub repository — link to be added", "Packet / dashboard screenshots — to be added", "Project write-up — to be added", "Demo — to be added", "Technical documentation — to be added"]
  }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalIntro = document.getElementById("modalIntro");
const modalDetails = document.getElementById("modalDetails");
const modalEvidence = document.getElementById("modalEvidence");
const modalClose = document.getElementById("modalClose");
let lastFocusedElement = null;

function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  lastFocusedElement = document.activeElement;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalIntro.textContent = project.intro;
  modalDetails.replaceChildren();
  project.details.forEach(([heading, content]) => {
    const block = document.createElement("section");
    block.className = "detail-block";
    const h = document.createElement("h3");
    h.textContent = heading;
    const p = document.createElement("p");
    p.textContent = content;
    block.append(h, p);
    modalDetails.append(block);
  });
  modalEvidence.replaceChildren();
  project.evidence.forEach(item => {
    const placeholder = document.createElement("span");
    placeholder.textContent = item;
    modalEvidence.append(placeholder);
  });
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});
modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", event => {
  if (event.target === modal) closeProject();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeProject();
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}
