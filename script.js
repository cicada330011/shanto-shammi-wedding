const RSVP_WHATSAPP_NUMBER = "8801641381288"; // '+' ছাড়া নিজের WhatsApp নম্বর দিন
const WEDDING_DATE = new Date("2027-01-15T14:00:00+06:00").getTime();

const I18N = {
  bn: {
    navHome: "হোম", navStory: "গল্প", navEvents: "অনুষ্ঠান", navRsvp: "RSVP",
    musicOff: "মিউজিক চালু", musicOn: "মিউজিক বন্ধ",
    sealTag: "ডিজিটাল আমন্ত্রণপত্র", openBtn: "কার্ড খুলুন",
    bismillah: "বিসমিল্লাহির রাহমানির রাহিম", eyebrow: "শুভ বিবাহের আমন্ত্রণপত্র",
    groom: "শান্ত", bride: "শাম্মী",
    subtitle: "আমাদের জীবনের নতুন অধ্যায়ে আপনাদের আন্তরিক দোয়া ও উপস্থিতি কামনা করছি।",
    mainDate: "১৫ জানুয়ারি ২০২৭ • দিয়াশুর, বরিশাল",
    days: "দিন", hours: "ঘণ্টা", mins: "মিনিট", secs: "সেকেন্ড",
    storyTitle: "আমাদের গল্প",
    storyText: "দুটি মন, দুটি পরিবার আর অসংখ্য সুন্দর মুহূর্তের মিলনে শুরু হচ্ছে আমাদের নতুন পথচলা। আপনাদের ভালোবাসা ও দোয়াই আমাদের সবচেয়ে বড় উপহার।",
    art1: "শান্ত ও শাম্মী", art2: "বরিশালের বিয়ে", art3: "ধানমন্ডি রিসিপশন",
    weddingBadge: "অনুষ্ঠান ১", weddingTitle: "বিয়ে",
    weddingDate: "১৫ জানুয়ারি ২০২৭", weddingTime: "দুপুর ২:০০টা", weddingVenue: "দিয়াশুর, বরিশাল",
    recBadge: "অনুষ্ঠান ২", recTitle: "রিসিপশন",
    recDate: "১৭ জানুয়ারি ২০২৭", recTime: "সন্ধ্যা ৭:০০টা", recVenue: "ধানমন্ডি পার্টি সেন্টার, ঢাকা",
    labelDate: "তারিখ:", labelTime: "সময়:", labelVenue: "স্থান:",
    btnMap: "Google Maps", btnCal: "ক্যালেন্ডারে সেভ",
    rsvpTitle: "উপস্থিতি নিশ্চিত করুন (RSVP)",
    rsvpDesc: "নিচের ফর্মটি পূরণ করে WhatsApp-এর মাধ্যমে আমাদের জানিয়ে দিন।",
    labelName: "আপনার নাম", labelStatus: "উপস্থিতি",
    optYes: "অবশ্যই উপস্থিত থাকব", optMaybe: "সম্ভবত আসব", optNo: "দুঃখিত, আসতে পারব না",
    labelCount: "মোট অতিথি সংখ্যা", labelNote: "শুভেচ্ছা বার্তা (ঐচ্ছিক)",
    btnSend: "WhatsApp-এ RSVP পাঠান", btnShare: "কার্ড লিংক কপি", copied: "লিংক কপি হয়েছে!",
    footer: "সকল আত্মীয়-স্বজন ও শুভাকাঙ্ক্ষীদের আন্তরিক আমন্ত্রণ।"
  },
  en: {
    navHome: "Home", navStory: "Story", navEvents: "Events", navRsvp: "RSVP",
    musicOff: "Play Music", musicOn: "Pause Music",
    sealTag: "Digital Invitation", openBtn: "Open Invitation",
    bismillah: "Bismillahir Rahmanir Rahim", eyebrow: "Wedding Invitation",
    groom: "Shanto", bride: "Shammi",
    subtitle: "We warmly invite you to share our joy and bless the beginning of our new journey.",
    mainDate: "15 January 2027 • Diashur, Barishal",
    days: "Days", hours: "Hours", mins: "Minutes", secs: "Seconds",
    storyTitle: "Our Story",
    storyText: "Two hearts, two families, and countless cherished moments come together as we begin our forever. Your prayers are our greatest gift.",
    art1: "Shanto & Shammi", art2: "Barishal Wedding", art3: "Dhanmondi Reception",
    weddingBadge: "Event 1", weddingTitle: "Wedding Ceremony",
    weddingDate: "15 January 2027", weddingTime: "2:00 PM", weddingVenue: "Diashur, Barishal",
    recBadge: "Event 2", recTitle: "Reception",
    recDate: "17 January 2027", recTime: "7:00 PM", recVenue: "Dhanmondi Party Center, Dhaka",
    labelDate: "Date:", labelTime: "Time:", labelVenue: "Venue:",
    btnMap: "Google Maps", btnCal: "Save to Calendar",
    rsvpTitle: "Confirm Attendance (RSVP)",
    rsvpDesc: "Fill out the form below to send your response directly via WhatsApp.",
    labelName: "Your Name", labelStatus: "Attendance",
    optYes: "Joyfully Attending", optMaybe: "Maybe", optNo: "Regretfully Unable to Attend",
    labelCount: "Number of Guests", labelNote: "Wishes / Note (Optional)",
    btnSend: "Send RSVP on WhatsApp", btnShare: "Copy Card Link", copied: "Link copied!",
    footer: "With love and warm regards to all family and friends."
  }
};

let currentLang = "bn";

document.getElementById("openCardBtn").addEventListener("click", () => {
  document.getElementById("sealOverlay").classList.add("hidden");
});

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById("langBtn").textContent = lang === "bn" ? "EN" : "বাংলা";
  updateAudioButtonText();
}

document.getElementById("langBtn").addEventListener("click", () => {
  applyLanguage(currentLang === "bn" ? "en" : "bn");
});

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

const audio = document.getElementById("bgAudio");
const audioBtn = document.getElementById("audioBtn");
function updateAudioButtonText() {
  if (!audioBtn || !audio) return;
  audioBtn.textContent = audio.paused ? I18N[currentLang].musicOff : I18N[currentLang].musicOn;
}
if (audio && audioBtn) {
  audioBtn.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
    updateAudioButtonText();
  });
}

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

document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const status = document.getElementById("guestStatus").value;
  const guests = document.getElementById("guestCount").value;
  const note = document.getElementById("guestNote").value.trim();
  const text = `আসসালামু আলাইকুম! Shanto & Shammi-এর বিয়ের RSVP:\nনাম: ${name}\nউপস্থিতি: ${status}\nসংখ্যা: ${guests}` + (note ? `\nশুভেচ্ছা: ${note}` : "");
  window.open(`https://wa.me/${RSVP_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

document.getElementById("shareBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    const btn = document.getElementById("shareBtn");
    const oldText = btn.textContent;
    btn.textContent = I18N[currentLang].copied;
    setTimeout(() => { btn.textContent = oldText; }, 1800);
  } catch {
    alert(window.location.href);
  }
});
