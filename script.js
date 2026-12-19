const RSVP_WHATSAPP_NUMBER = "8801700000000"; // Replace with your WhatsApp number (no '+' sign)
const WEDDING_DATE = new Date("2027-01-15T14:00:00+06:00").getTime();

document.getElementById("waDisplayNum").textContent = `(${RSVP_WHATSAPP_NUMBER})`;

const I18N = {
  bn: {
    coverTop: "শুভ বিবাহের আমন্ত্রণপত্র", coverDate: "১৫ • ০১ • ২০২৭", openBtn: "আমন্ত্রণপত্র খুলুন →",
    musicOff: "মিউজিক", musicOn: "বন্ধ",
    blessingKicker: "উভয় পরিবারের দোয়া ও আশীর্বাদে",
    brideFull: "শাম্মী আক্তার", daughterOf: "কন্যা", brideParents: "শাম্মীর পিতা ও মাতা",
    groomFull: "শান্ত ইসলাম", sonOf: "পুত্র", groomParents: "শান্তর পিতা ও মাতা",
    scrollDown: "নিচে দেখুন ⌄",
    saveTheDate: "তারিখ সংরক্ষণ", pullTitle: "টেনে তারিখ দেখুন",
    pullSub: "সিল্ক ট্যাসেল নিচে টানুন বা ট্যাপ করে বিয়ের শুভ সময় দেখুন।",
    auspicious: "শুভ লগ্ন", tasselHint: "নিচের ট্যাসেল টানুন বা ট্যাপ করুন",
    nikahBadge: "আকদ ও ওয়ালিমা", weddingBigDate: "১৫ জানুয়ারি ২০২৭ • দুপুর ২:০০টা",
    muhuratText: "শুক্রবার — শুভ আকদ ও মুবারক", labelVenue: "স্থান:",
    pullHintStatus: "ট্যাসেল টানুন বা ট্যাপ করুন",
    revealedStatus: "তারিখ দেখা যাচ্ছে (লুকাতে ট্যাপ করুন)",
    countingKicker: "প্রতিটি মুহূর্তের অপেক্ষা", countdownTitle: "কবুল বলার অপেক্ষায়",
    days: "দিন", hours: "ঘণ্টা", mins: "মিনিট", secs: "সেকেন্ড",
    addGcal: "📅 Google Calendar-এ যোগ করুন",
    formalKicker: "আনুষ্ঠানিক আমন্ত্রণ", openLetter: "আমাদের চিঠি খুলুন",
    sealSub: "গোল্ড ওয়াক্স সিলে ট্যাপ করে পরিবারের আমন্ত্রণপত্র পড়ুন।",
    letterHead: "বিসমিল্লাহির রাহমানির রাহিম",
    letterBody: "মহান আল্লাহর শুকরিয়া ও মুরুব্বিদের দোয়ায় শান্ত ও শাম্মীর শুভ আকদ ও বিয়েতে (১৫ জানুয়ারি ২০২৭, দিয়াশুর, বরিশাল) এবং ওয়ালিমা সংবর্ধনায় (১৭ জানুয়ারি ২০২৭, ধানমন্ডি, ঢাকা) আপনাদের উপস্থিতি একান্ত কাম্য।",
    letterSign: "আন্তরিক দোয়াসহ, আমাদের পরিবার",
    tapSeal: "খুলতে খামে ট্যাপ করুন", tapClose: "বন্ধ করতে খামে ট্যাপ করুন",
    celKicker: "বিবাহের আয়োজন", eventsHeading: "অনুষ্ঠানসূচি",
    cel01: "অনুষ্ঠান ০১", weddingTitle: "বিয়ে ও আকদ",
    weddingDate: "শুক্রবার, ১৫ জানুয়ারি ২০২৭", weddingTime: "দুপুর ২:০০টা", weddingVenue: "দিয়াশুর, বরিশাল",
    cel02: "অনুষ্ঠান ০২", recTitle: "রিসিপশন (ওয়ালিমা)",
    recDate: "রোববার, ১৭ জানুয়ারি ২০২৭", recTime: "সন্ধ্যা ৭:০০টা", recVenue: "ধানমন্ডি পার্টি সেন্টার, ঢাকা",
    viewLocation: "📍 লোকেশন দেখুন",
    venuesHeading: "বিয়ে ও রিসিপশনের স্থান",
    weddingBadgeShort: "বিয়ের স্থান", recBadgeShort: "রিসিপশনের স্থান",
    venueNote: "আকদ ও বিয়ের অনুষ্ঠানের জন্য সরাসরি Google Maps-এ দিকনির্দেশনা দেখুন।",
    recVenueNote: "ওয়ালিমা সংবর্ধনার জন্য সরাসরি Google Maps-এ দিকনির্দেশনা দেখুন।",
    getDirections: "➤ Google Maps-এ দিকনির্দেশনা",
    kindlyRespond: "অনুগ্রহ করে জানান", rsvpTitle: "WhatsApp-এ RSVP",
    rsvpIntro: "আপনাদের উপস্থিতি ও দোয়া আমাদের জন্য সবচেয়ে বড় পাওয়া। WhatsApp-এ নিশ্চিত করুন।",
    yourNameOpt: "আপনার নাম (ঐচ্ছিক)", attendanceLabel: "উপস্থিতি",
    choiceYes: "আনন্দে উপস্থিত থাকব", choiceBless: "দোয়া ও শুভকামনা",
    guestsLabel: "অতিথি সংখ্যা", waBtnText: "RSVP via WhatsApp",
    copyLink: "কার্ড লিংক কপি করুন", copied: "লিংক কপি হয়েছে!",
    footerQuote: "আল্লাহ এই বন্ধনকে বরকত, ভালোবাসা ও আনন্দে ভরিয়ে দিন।",
    footerMeta: "শান্ত ও শাম্মী • শুক্রবার, ১৫ জানুয়ারি ২০২৭"
  },
  en: {
    coverTop: "WEDDING INVITATION", coverDate: "15 • 01 • 2027", openBtn: "Tap to Open Invitation →",
    musicOff: "Music", musicOn: "Pause",
    blessingKicker: "WITH THE BLESSINGS OF OUR FAMILIES",
    brideFull: "Shammi Akter", daughterOf: "Daughter of", brideParents: "Mr. & Mrs. Shammi's Parents",
    groomFull: "Shanto Islam", sonOf: "Son of", groomParents: "Mr. & Mrs. Shanto's Parents",
    scrollDown: "SCROLL DOWN ⌄",
    saveTheDate: "SAVE THE DATE", pullTitle: "Pull to Reveal",
    pullSub: "Gently pull down or tap the silk tassel to unveil our auspicious wedding date.",
    auspicious: "The Auspicious Date", tasselHint: "Pull down or tap the tassel below",
    nikahBadge: "NIKAH & WALIMAH", weddingBigDate: "15 January 2027 • 2:00 PM",
    muhuratText: "Friday — Nikah & Mubarak", labelVenue: "Venue:",
    pullHintStatus: "PULL OR TAP TASSEL",
    revealedStatus: "DATE REVEALED! (TAP TO HIDE)",
    countingKicker: "COUNTING EVERY MOMENT", countdownTitle: "Until We Say Qubool",
    days: "DAYS", hours: "HOURS", mins: "MINS", secs: "SECS",
    addGcal: "📅 Add to Google Calendar",
    formalKicker: "A FORMAL INVITATION", openLetter: "Open Our Letter",
    sealSub: "Tap the champagne-gold wax seal to open the formal invitation from our families.",
    letterHead: "Bismillahir Rahmanir Rahim",
    letterBody: "With gratitude to Almighty Allah and the prayers of our elders, our families joyfully invite you to grace the Nikah & wedding of Shanto & Shammi on Friday, 15 January 2027 in Diashur, Barishal, and to share in our Walimah reception on Sunday, 17 January 2027 in Dhanmondi, Dhaka.",
    letterSign: "With Warmest Duas, Our Families",
    tapSeal: "TAP ENVELOPE TO OPEN", tapClose: "TAP ENVELOPE TO CLOSE",
    celKicker: "WEDDING CELEBRATIONS", eventsHeading: "Events & Schedule",
    cel01: "CELEBRATION 01", weddingTitle: "Nikah & Wedding Ceremony",
    weddingDate: "Friday, 15 January 2027", weddingTime: "2:00 PM", weddingVenue: "Diashur, Barishal",
    cel02: "CELEBRATION 02", recTitle: "Reception (Walimah)",
    recDate: "Sunday, 17 January 2027", recTime: "7:00 PM", recVenue: "Dhanmondi Party Center, Dhaka",
    viewLocation: "📍 View Location",
    venuesHeading: "Wedding & Reception Venues",
    weddingBadgeShort: "WEDDING VENUE", recBadgeShort: "RECEPTION VENUE",
    venueNote: "Tap below to open live Google Maps directions for the Nikah & wedding ceremony.",
    recVenueNote: "Tap below to open live Google Maps directions for the Walimah reception.",
    getDirections: "➤ Get Directions on Google Maps",
    kindlyRespond: "KINDLY RESPOND", rsvpTitle: "RSVP on WhatsApp",
    rsvpIntro: "Your presence and duas mean the world to us. Kindly confirm your attendance on WhatsApp.",
    yourNameOpt: "Your Name (Optional)", attendanceLabel: "Attendance",
    choiceYes: "Joyfully Attending", choiceBless: "Sending Duas",
    guestsLabel: "Guests", waBtnText: "RSVP via WhatsApp",
    copyLink: "Copy Invitation Link", copied: "Link copied!",
    footerQuote: "May Allah bless this union with endless barakah, love & joy.",
    footerMeta: "Shanto & Shammi • Friday, 15 January 2027"
  }
};

let currentLang = "en";
let selectedStatus = "Joyfully Attending";

const audio = document.getElementById("bgAudio");
const audioBtn = document.getElementById("audioBtn");

function updateAudioBtn() {
  audioBtn.textContent = audio.paused ? I18N[currentLang].musicOff : I18N[currentLang].musicOn;
}

// Start music immediately when opening the invitation, then flip the 3D LOVE book
document.getElementById("openCoverBtn").addEventListener("click", () => {
  if (audio && audio.paused) {
    audio.play().then(updateAudioBtn).catch(() => {});
  }
  const cover = document.getElementById("coverScreen");
  cover.classList.add("opening");
  setTimeout(() => {
    cover.classList.add("hidden");
  }, 1150);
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
  revealStatus.textContent = open ? I18N[currentLang].revealedStatus : I18N[currentLang].pullHintStatus;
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

// Language Toggle
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  revealStatus.textContent = isTasselOpen ? dict.revealedStatus : dict.pullHintStatus;
  envelopeNote.textContent = envelopeStage.classList.contains("open") ? dict.tapClose : dict.tapSeal;
  document.getElementById("langBtn").textContent = lang === "en" ? "বাংলা" : "EN";
  updateAudioBtn();
}

document.getElementById("langBtn").addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "bn" : "en");
});

// Envelope Toggle
const envelopeStage = document.getElementById("envelopeStage");
const envelopeToggle = document.getElementById("envelopeToggle");
const envelopeNote = document.getElementById("envelopeNote");

function toggleEnvelope() {
  const isOpen = envelopeStage.classList.toggle("open");
  envelopeToggle.setAttribute("aria-expanded", String(isOpen));
  envelopeNote.textContent = isOpen ? I18N[currentLang].tapClose : I18N[currentLang].tapSeal;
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

// Audio Button Toggle
audioBtn.addEventListener("click", () => {
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
  updateAudioBtn();
});

// Attendance Selection
document.querySelectorAll(".choice-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedStatus = btn.getAttribute("data-status");
  });
});

// WhatsApp RSVP Submit
document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guestName").value.trim() || "Guest";
  const guests = document.getElementById("guestCount").value || "1";
  const msg = `Assalamu Alaikum! RSVP for Shanto & Shammi Wedding:\nName: ${name}\nAttendance: ${selectedStatus}\nGuests: ${guests}`;
  window.open(`https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

// Copy Link Button
document.getElementById("shareBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    const btn = document.getElementById("shareBtn");
    const prev = btn.textContent;
    btn.textContent = I18N[currentLang].copied;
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
