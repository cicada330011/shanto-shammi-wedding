const RSVP_WHATSAPP_NUMBER = "8801641381288"; // '+' ছাড়া নিজের WhatsApp নম্বর দিন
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
    pullSub: "সিল্ক ট্যাসেল বা কার্ডে ট্যাপ করে বিয়ের শুভ সময় দেখুন।",
    auspicious: "শুভ লগ্ন", tasselHint: "নিচের ট্যাসেল বা কার্ডে ট্যাপ করুন",
    shubhoBibaho: "শুভ বিবাহ", weddingBigDate: "১৫ জানুয়ারি ২০২৭ • দুপুর ২:০০টা",
    muhuratText: "শুক্রবার — শুভ মুহূর্ত", labelVenue: "স্থান:",
    countingKicker: "প্রতিটি মুহূর্তের অপেক্ষা", countdownTitle: "আমাদের শুভদিন",
    days: "দিন", hours: "ঘণ্টা", mins: "মিনিট", secs: "সেকেন্ড",
    addGcal: "📅 Google Calendar-এ যোগ করুন", downloadIcs: "⬇ .ics ডাউনলোড",
    formalKicker: "আনুষ্ঠানিক আমন্ত্রণ", openLetter: "আমাদের চিঠি খুলুন",
    sealSub: "গোল্ড ওয়াক্স সিলে ট্যাপ করে পরিবারের আমন্ত্রণপত্র পড়ুন।",
    letterHead: "আনন্দ ও কৃতজ্ঞতায়",
    letterBody: "আমাদের পরিবার আপনাদের উপস্থিতি ও দোয়া কামনা করছে শান্ত ও শাম্মীর বিয়েতে (১৫ জানুয়ারি ২০২৭) এবং রিসিপশনে (১৭ জানুয়ারি ২০২৭)।",
    letterSign: "ভালোবাসায়, আমাদের পরিবার", tapSeal: "খুলতে সিলে ট্যাপ করুন", tapClose: "বন্ধ করতে সিলে ট্যাপ করুন",
    celKicker: "বিবাহের আয়োজন", eventsHeading: "অনুষ্ঠানসূচি",
    cel01: "অনুষ্ঠান ০১", weddingTitle: "বিয়ে",
    weddingDate: "শুক্রবার, ১৫ জানুয়ারি ২০২৭", weddingTime: "দুপুর ২:০০টা", weddingVenue: "দিয়াশুর, বরিশাল",
    cel02: "অনুষ্ঠান ০২", recTitle: "রিসিপশন",
    recDate: "রোববার, ১৭ জানুয়ারি ২০২৭", recTime: "সন্ধ্যা ৭:০০টা", recVenue: "ধানমন্ডি পার্টি সেন্টার, ঢাকা",
    viewLocation: "📍 লোকেশন দেখুন", venueHeading: "বিয়ের স্থান",
    venueNote: "ফ্রি হোস্টিংয়ে এম্বেড ম্যাপ অনেক সময় এরর দেয়—সরাসরি Google Maps-এ দিকনির্দেশনা দেখুন।",
    getDirections: "➤ Google Maps-এ দিকনির্দেশনা",
    kindlyRespond: "অনুগ্রহ করে জানান", rsvpTitle: "WhatsApp-এ RSVP",
    rsvpIntro: "আপনাদের উপস্থিতি ও দোয়া আমাদের জন্য সবচেয়ে বড় পাওয়া। WhatsApp-এ নিশ্চিত করুন।",
    yourNameOpt: "আপনার নাম (ঐচ্ছিক)", attendanceLabel: "উপস্থিতি",
    choiceYes: "আনন্দে উপস্থিত থাকব", choiceBless: "দোয়া ও শুভকামনা",
    guestsLabel: "অতিথি সংখ্যা", waBtnText: "RSVP via WhatsApp",
    copyLink: "কার্ড লিংক কপি করুন", copied: "লিংক কপি হয়েছে!",
    footerQuote: "এই মিলন হোক অফুরন্ত ভালোবাসা ও আনন্দে ভরা।",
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
    shubhoBibaho: "SHUBHO BIBAHO", weddingBigDate: "15 January 2027 • 2:00 PM",
    muhuratText: "Friday — Auspicious Muhurat", labelVenue: "Venue:",
    countingKicker: "COUNTING EVERY MOMENT", countdownTitle: "Until We Say I Do",
    days: "DAYS", hours: "HOURS", mins: "MINS", secs: "SECS",
    addGcal: "📅 Add to Google Calendar", downloadIcs: "⬇ Download .ics",
    formalKicker: "A FORMAL INVITATION", openLetter: "Open Our Letter",
    sealSub: "Tap the champagne-gold wax seal to open the formal invitation from our families.",
    letterHead: "With Joy & Gratitude",
    letterBody: "Our families warmly request the honor of your presence and blessings at the wedding of Shanto & Shammi on Friday, 15 January 2027, followed by the reception on Sunday, 17 January 2027.",
    letterSign: "With Love, Our Families", tapSeal: "TAP SEAL TO OPEN", tapClose: "TAP SEAL TO CLOSE",
    celKicker: "WEDDING CELEBRATIONS", eventsHeading: "Events & Schedule",
    cel01: "CELEBRATION 01", weddingTitle: "Wedding Ceremony",
    weddingDate: "Friday, 15 January 2027", weddingTime: "2:00 PM", weddingVenue: "Diashur, Barishal",
    cel02: "CELEBRATION 02", recTitle: "Reception",
    recDate: "Sunday, 17 January 2027", recTime: "7:00 PM", recVenue: "Dhanmondi Party Center, Dhaka",
    viewLocation: "📍 View Location", venueHeading: "Wedding Venue",
    venueNote: "Embedded map APIs often show errors on free hosts—tap below to open live Google Maps directions.",
    getDirections: "➤ Get Directions on Google Maps",
    kindlyRespond: "KINDLY RESPOND", rsvpTitle: "RSVP on WhatsApp",
    rsvpIntro: "Your presence and blessings mean the world to us. Kindly confirm your attendance on WhatsApp.",
    yourNameOpt: "Your Name (Optional)", attendanceLabel: "Attendance",
    choiceYes: "Joyfully Attending", choiceBless: "Sending Blessings",
    guestsLabel: "Guests", waBtnText: "RSVP via WhatsApp",
    copyLink: "Copy Invitation Link", copied: "Link copied!",
    footerQuote: "May this union be blessed with endless love & joy.",
    footerMeta: "Shanto & Shammi • Friday, 15 January 2027"
  }
};

let currentLang = "en";
let selectedStatus = "Joyfully Attending";

document.getElementById("openCoverBtn").addEventListener("click", () => {
  document.getElementById("coverScreen").classList.add("hidden");
});

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("langBtn").textContent = lang === "en" ? "বাংলা" : "EN";
  updateAudioBtn();
}

document.getElementById("langBtn").addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "bn" : "en");
});

// Tassel toggle
const tasselBtn = document.getElementById("tasselBtn");
function toggleTassel() {
  const isOpen = tasselBtn.classList.toggle("open");
  tasselBtn.setAttribute("aria-expanded", String(isOpen));
}
tasselBtn.addEventListener("click", toggleTassel);
document.getElementById("tasselHandle").addEventListener("click", toggleTassel);

// Envelope toggle
const envelopeStage = document.getElementById("envelopeStage");
const envelopeNote = document.getElementById("envelopeNote");
document.getElementById("envelopeToggle").addEventListener("click", (e) => {
  const isOpen = envelopeStage.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", String(isOpen));
  envelopeNote.textContent = isOpen ? I18N[currentLang].tapClose : I18N[currentLang].tapSeal;
});

// Countdown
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

// Audio
const audio = document.getElementById("bgAudio");
const audioBtn = document.getElementById("audioBtn");
function updateAudioBtn() {
  audioBtn.textContent = audio.paused ? I18N[currentLang].musicOff : I18N[currentLang].musicOn;
}
audioBtn.addEventListener("click", () => {
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
  updateAudioBtn();
});

// .ics
const ICS_EVENTS = {
  wedding: { filename: "shanto-shammi-wedding.ics", summary: "Shanto & Shammi - Wedding Ceremony", location: "Diashur, Barishal", start: "20270115T080000Z", end: "20270115T120000Z" },
  reception: { filename: "shanto-shammi-reception.ics", summary: "Shanto & Shammi - Reception", location: "Dhanmondi Party Center, Dhaka", start: "20270117T130000Z", end: "20270117T170000Z" }
};
document.querySelectorAll("[data-ics]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const ev = ICS_EVENTS[btn.getAttribute("data-ics")];
    if (!ev) return;
    const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ShantoShammi//WeddingInvitation//EN","BEGIN:VEVENT",`DTSTART:${ev.start}`,`DTEND:${ev.end}`,`SUMMARY:${ev.summary}`,`LOCATION:${ev.location}`,"END:VEVENT","END:VCALENDAR"].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = ev.filename;
    a.click();
    URL.revokeObjectURL(a.href);
  });
});

// RSVP choice buttons
document.querySelectorAll(".choice-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedStatus = btn.getAttribute("data-status");
  });
});

// RSVP submit
document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guestName").value.trim() || "Guest";
  const guests = document.getElementById("guestCount").value || "1";
  const msg = `Assalamu Alaikum! RSVP for Shanto & Shammi Wedding:\nName: ${name}\nAttendance: ${selectedStatus}\nGuests: ${guests}`;
  window.open(`https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

// Share link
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
