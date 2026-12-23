const RSVP_WHATSAPP_NUMBER = "8801641381288"; // Replace with your WhatsApp number (no '+' sign)
const WEDDING_DATE = new Date("2027-01-15T14:00:00+06:00").getTime();
const BG_MUSIC_VOLUME = 1; // loudness is set inside the mp3 itself (works on iPhone too)

document.getElementById("waDisplayNum").textContent = `(${RSVP_WHATSAPP_NUMBER})`;

let selectedStatus = "Joyfully Attending";
const audio = document.getElementById("bgAudio");

if (audio) {
  audio.volume = BG_MUSIC_VOLUME;
}

// Start music immediately at 2% volume when opening the invitation, then flip the 3D LOVE book
document.getElementById("openCoverBtn").addEventListener("click", () => {
  if (audio && audio.paused) {
    audio.volume = BG_MUSIC_VOLUME;
    audio.play().catch(() => {});
  }
  const cover = document.getElementById("coverScreen");
  cover.classList.add("opening");
  setTimeout(() => {
    cover.classList.add("hidden");
  }, 1150);
});

// Music on/off button
const musicBtn = document.getElementById("musicBtn");
function syncMusicBtn() {
  musicBtn.textContent = audio.paused ? "🔇" : "🔊";
  musicBtn.setAttribute("aria-label", audio.paused ? "Play music" : "Stop music");
}
musicBtn.addEventListener("click", () => {
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
});
audio.addEventListener("play", syncMusicBtn);
audio.addEventListener("pause", syncMusicBtn);
document.getElementById("openCoverBtn").addEventListener("click", () => {
  syncMusicBtn();
  musicBtn.hidden = false;
});

// Pull-to-Reveal Tassel
const tasselBtn = document.getElementById("tasselBtn");
const tasselHandle = document.getElementById("tasselHandle");
const revealStatus = document.getElementById("revealStatus");
let isTasselOpen = false;
let isDragging = false;
let dragStartY = 0;
let dragDeltaY = 0;

function setTasselState(open) {
  isTasselOpen = open;
  tasselBtn.classList.toggle("open", open);
  tasselBtn.setAttribute("aria-expanded", String(open));
  revealStatus.textContent = open
    ? "DATE REVEALED! (TAP TO HIDE)"
    : "PULL OR TAP TASSEL";
}

tasselBtn.addEventListener("click", () => setTasselState(!isTasselOpen));

tasselHandle.addEventListener("pointerdown", (e) => {
  isDragging = true;
  dragStartY = e.clientY;
  dragDeltaY = 0;
  tasselHandle.setPointerCapture(e.pointerId);
});

tasselHandle.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  dragDeltaY = Math.max(-12, Math.min(85, e.clientY - dragStartY));
  tasselHandle.style.transform = `translateY(${dragDeltaY}px)`;
});

function finishPull() {
  if (!isDragging) return;
  isDragging = false;
  tasselHandle.style.transform = "";
  setTasselState(!isTasselOpen);
  dragDeltaY = 0;
}
tasselHandle.addEventListener("pointerup", finishPull);
tasselHandle.addEventListener("pointercancel", finishPull);

// Envelope Toggle
const envelopeStage = document.getElementById("envelopeStage");
const envelopeToggle = document.getElementById("envelopeToggle");
const envelopeNote = document.getElementById("envelopeNote");

function toggleEnvelope() {
  const isOpen = envelopeStage.classList.toggle("open");
  envelopeToggle.setAttribute("aria-expanded", String(isOpen));
  envelopeNote.textContent = isOpen
    ? "TAP ENVELOPE TO CLOSE"
    : "TAP ENVELOPE TO OPEN";
}
envelopeToggle.addEventListener("click", toggleEnvelope);
envelopeToggle.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleEnvelope();
  }
});

// Countdown Timer
function updateCountdown() {
  const diff = Math.max(0, WEDDING_DATE - Date.now());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  document.getElementById("cd-days").textContent = String(d).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(s).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Attendance Selection
document.querySelectorAll(".choice-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedStatus = btn.getAttribute("data-status");
    document.getElementById("guestField").hidden = selectedStatus !== "Joyfully Attending";
  });
});

// WhatsApp RSVP Submit
document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guestName").value.trim() || "Guest";
  const guests = document.getElementById("guestCount").value || "1";
  const msg = `Assalamu Alaikum! RSVP for Shanto & Shammi Wedding:\nName: ${name}\nAttendance: ${selectedStatus}${selectedStatus === "Joyfully Attending" ? `\nGuests: ${guests}` : ""}`;
  window.open(`https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

// Copy Link Button
document.getElementById("shareBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    const btn = document.getElementById("shareBtn");
    const prev = btn.textContent;
    btn.textContent = "Link copied!";
    setTimeout(() => { btn.textContent = prev; }, 1800);
  } catch {
    alert(window.location.href);
  }
});

// Scroll Reveal (IntersectionObserver)
const revealTargets = document.querySelectorAll(
  ".block-section, .gold-event-card, .site-footer"
);
revealTargets.forEach((el) => el.classList.add("reveal-item"));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
revealTargets.forEach((el) => revealObserver.observe(el));

// Continuous Snowfall-Style Hearts & Stars (Left & Right Sides Only, No Yellow Sparkles)
(function createFallingParticles() {
  const layer = document.getElementById("fallingLayer");
  if (!layer) return;

  const symbols = ["♥", "♡", "✦", "✧", "⋆"];
  const colors = ["#d48a9c", "#c78b99", "#e2b2be", "#f0cad3"];
  const count = 24;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fall-particle";
    el.textContent = symbols[i % symbols.length];

    // Keep particles strictly on the left or right outer edges
    const isLeftSide = i % 2 === 0;
    const left = isLeftSide
      ? Math.random() * 17
      : 83 + Math.random() * 15;

    const size = 10 + Math.random() * 12;
    const duration = 8 + Math.random() * 10;
    const delay = -Math.random() * duration;
    const driftX = isLeftSide
      ? -6 + Math.random() * 24
      : -24 + Math.random() * 24;
    const spin = (Math.random() - 0.5) * 240;

    el.style.left = `${left}vw`;
    el.style.fontSize = `${size}px`;
    el.style.color = colors[i % colors.length];
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;
    el.style.setProperty("--drift-x", `${driftX}px`);
    el.style.setProperty("--spin", `${spin}deg`);

    layer.appendChild(el);
  }
})();