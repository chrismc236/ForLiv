/* ==========================================================================
   FOR YOU — script.js
   Everything you'll actually want to edit lives in the CONFIG section below.
   You don't need to touch anything past "DO NOT EDIT BELOW" unless you
   want to.
   ========================================================================== */

/* =========================== 1. CONFIG =================================== */

// The date your relationship "officially" started. Format: YYYY-MM-DDTHH:MM:SS
// Example: midnight on Valentine's Day 2024:
const startDate = new Date("2026-03-23T00:00:00");

// A short line under the live timer. Feel free to rewrite it.
const timerFootnote = "and counting, always.";

// --- The 100 reasons. Edit, replace, add your own — keep it at 100 or change
// the count, the generator adapts either way. ---
const reasons = [
  "The way you laugh at your own jokes before you finish telling them.",
  "You remember the small things I mention once in passing so so many times.",
  "You make ordinary errands, like going to Casey's, feel like an adventure.",
  "The way your face changes when you talk about something you love.",
  "You're the first person I want to tell good news every day.",
  "You're the first person I want to call on a bad day too.",
  "You always know how to calm me down when I'm stressed.",
  "You still get excited about food you already know you love, like Jalapeno Poppers.",
  "The way you perk up when I queue a song in the Spotify jam that you really like. ",
  "You never make me feel silly for caring about something.",
  "You're ridiculously patient with me when I'm figuring things out, most of the time.",
  "You sing in the car so well and you get so into your bad bitch songs.",
  "You ask good questions and actually listen to the answers.",
  "Your laugh after a bad joke makes me laugh more than the actual joke.",
  "The way you stick out your tongue at me when you're bored.",
  "You take up so much space in my mind and my camera roll at all times.",
  "You're kind to people who can't do anything for you.",
  "You say what you know will cheer me up, every single time without fail. ",
  "You've never once made me feel like too much.",
  "You cry at things that matter and aren't embarrassed by it.",
  "You always reference old inside jokes at the best possible times.",
  "The way you automatically include me in all our weekend plans this summer.",
  "You root for me louder than I root for myself sometimes.",
  "You're value how everyone feels in a group at all times.",
  "You make me want to be a better, softer version of myself.",
  "You still text me things that made you think of me.",
  "The way you wake up looking good yet you always deny it.",
  "The way you point the camera away on Facetime when I make you blush.",
  "You give the best hugs when I have to leave, the type to make me want to never let go.",
  "You're my favourite person to do absolutely nothing with.",
  "You never let an argument end without checking we're actually okay.",
  "You're proud of me in a way that isn't quiet about it.",
  "The way you say good morning and good night like you mean it.",
  "You make fun of me in exactly the way that makes me laugh, not the way that stings.",
  "You've never once used something I told you in confidence against me.",
  "You stick up for me in front of others when I can't do it myself.",
  "You love your family so much, even when you're mad at them.",
  "You always let people have a chance to speak.",
  "You remember our anniversary without a reminder.",
  "You've made me feel like home is a person, not a place.",
  "The way you say 'come here' when you can tell I've had a long day.",
  "You always listen when I talk and apologize if you get distracted.",
  "You're the calm in most of my storms.",
  "You make me laugh so hard I forget what we were arguing about.",
  "You show up. Every time. Even when it's inconvenient.",
  "You've never made me feel like my feelings were an overreaction.",
  "The way your hand finds mine without either of us thinking about it.",
  "You're endlessly, stubbornly loyal.",
  "You still get a little nervous before things that matter to you.",
  "You make hour long car rides feel like ten minutes.",
  "You've got a memory for the details I forget about my own life.",
  "You never let me apologise for taking up space.",
  "You make fun plans a whole day better just by being there.",
  "The way you say my name softly when I'm upset.",
  "You're generous in ways that have nothing to do with money.",
  "You take my side, even when you gently tell me I'm wrong first.",
  "You've never once made our relationship feel like a competition.",
  "You still choose me, on the boring days as much as the good ones.",
  "You make me feel safe enough to be a mess sometimes.",
  "The way you get quietly determined about the things you care about.",
  "You've taught me more about patience than anyone else ever has.",
  "You give the kind of advice that actually helps, not just sounds nice.",
  "You never let me forget how loved I am, even on ordinary Tuesdays.",
  "You've got the best terrible sense of humour.",
  "You know exactly when I need space and exactly when I need you close.",
  "The way you say 'I've miss you' and actually mean it.",
  "You've never made me feel like a burden, even when I felt like one.",
  "Your smile is enough to cheer me up for a week.",
  "You are always down to stay up late with me, even when we're both tired and have nothing to do.",
  "You make effort look effortless.",
  "You've kept every promise that actually mattered.",
  "The way you look at me when you think I'm not paying attention.",
  "You never let me talk myself out of something I'm excited about.",
  "You're endlessly encouraging, even about my worst ideas.",
  "You've made me a genuinely happier person just by being in my life.",
  "You remember birthdays, anniversaries, and the little dates only we care about.",
  "You still get shy sometimes, even after all this time.",
  "You make it so known to others how we're together.",
  "You've never once made love feel conditional.",
  "You get jealous at every interaction I have with any girls.",
  "You make the hard days softer just by being in them with me.",
  "You've got opinions on everything and I love arguing with you about them.",
  "You follow through with crazy stuff with me, like going to Romantix.",
  "The way you call me a freak when you obviously are one too.",
  "You've made ordinary 5 minute meetups something to look forward to.",
  "You never let me feel alone in something, even from far away.",
  "You're always making me feel welcome, no matter the situation.",
  "You've taught me what steady, unshowy love actually looks like.",
  "You give better advice than most people I pay to give me advice.",
  "The way you say my name when you're proud of me.",
  "You've never made me question where I stand with you.",
  "I would always rather chill in your basement with you than go out with friends.",
  "Your laugh makes me want to tell jokes 24/7.",
  "You're so good with kids of any age, it's so inspiring to see.",
  "The way you say 'tell me everything' and actually want to hear it.",
  "You've never let distance, time, or bad days change how you show up.",
  "You make the ordinary parts of life feel worth paying attention to.",
  "You still, after everything, feel like the best decision I ever made.",
  "You make even the quiet, uneventful days feel worth remembering.",
  "Simply put — you're it for me, and I never get tired of knowing that."
];

// --- "Open when..." envelopes. Write from the heart — these show as a
// pop-up when the matching envelope is tapped. Use \n for a line break. ---
const envelopeMessages = {
  sad: {
    title: "when you're sad",
    text: "Hey. I know today's heavy right now, and I wish I could just sit with you instead of you reading this.\n\nWhatever it is, it doesn't change how I feel about you — not even a little. You're allowed to feel exactly what you're feeling. I'm not going anywhere, and neither is this.\n\nText me. Call me. Or just breathe for a minute. I've got you."
  },
  miss: {
    title: "when you miss me",
    text: "Good. I hope you do, because I miss you right back — more than I usually say out loud.\n\nDistance doesn't make this smaller, it just makes the next hello better. Until then, you're the first thing I think about most mornings and one of the last things most nights.\n\nWe'll be in the same room again soon. Hang in there."
  },
  smile: {
    title: "you need to smile",
    text: "Okay, official orders: think about the time we couldn't stop laughing over something that wasn't even that funny, like fat campers or Brayden Bell's lisp.\n\nThink about when I ran down the hill at the Cliffs of Moher. Think about the next stupid, cringe freaked out line I tell you.\n\nThere. I know you smiled so I win."
  },
  anniversary: {
    title: "our anniversary",
    text: "Happy us-day.\n\nOut of every version of my life I could be living, I'm endlessly glad I'm living the one with you in it. Thank you for choosing this, choosing us, again and again, one ordinary and extraordinary day at a time.\n\nHere's to the next one. I love you."
  }
};

// --- Gallery photos. Drop image files into the /images folder, then list
// them here. "caption" is optional — delete the line if you don't want one. ---
const galleryPhotos = [
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.32.jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.32 (1).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.32 (2).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.32 (3).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.33.jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.33 (1).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.33 (2).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.33 (3).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.33 (4).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.33 (5).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.25.38.jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.34.29.jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.34.29 (1).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.34.30.jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.34.30 (1).jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.34.34.jpeg" },
  { src: "images/WhatsApp Image 2026-10-11 at 12.34.34 (1).jpeg" },
];

// --- Bucket list. Add or remove lines freely. ---
const bucketListItems = [
  "Go for a walk with our dogs",
  "Road trip to Oregon together",
  "Walk by the canal near my house",
  "Chapstick challenge",
  "Return to Ireland trip and retrieve some chicken rolls",
  "Move in together",
  "Propose",
  "Cook for each other date night",
  "Go somewhere just to see the stars",
  "Karaoke night somewhere private"
];

// --- Timeline of memories. Add as many entries as you like. ---
const memories = [
  { date: "The beginning", title: "How it started", desc: "We were sat around Arrowhead campfire and you said I'm so hungry I could eat Aoife Farrelly. Since then, we went on the original two man, shared Nerds Gummy clusters and made fun of Adam so many times." },
  { date: "First date", title: "Nervous and a little too dressed up", desc: "The first time we stayed up together just me and you, we were in the laundry room just talking. We walked back to your cabin and you showed me your jellyfish lava lamp. That's when I knew." },
  { date: "A turning point", title: "The moment it got serious", desc: "Galway in March. King Ding and Buzzballs. Back rubs and tea. The best day of my life because it confirmed that you liked me as much as I liked you all along." },
  { date: "Today", title: "Still here, still us", desc: "And still writing new lines for this list, one memory at a time." }
];

/* ======================== DO NOT EDIT BELOW ============================= */
/* (unless you want to — it's just wiring, not feelings)                    */
/* ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFloatingHearts();
  initTimer();
  initReasons();
  initEnvelopes();
  initGallery();
  initBucketList();
  initTimeline();
  initSecretHeart();
  initDotNav();
  initRevealOnScroll();
});

/* ---------------------------- Floating hearts ---------------------------- */

function initFloatingHearts(){
  const container = document.getElementById("floating-hearts");
  if (!container) return;
  const symbols = ["❤", "💕", "💗", "✦"];

  function spawnHeart(){
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    const left = Math.random() * 100;
    const size = 10 + Math.random() * 18;
    const duration = 12 + Math.random() * 10;
    const drift = (Math.random() * 160 - 80) + "px";

    heart.style.left = left + "vw";
    heart.style.fontSize = size + "px";
    heart.style.setProperty("--drift", drift);
    heart.style.animationDuration = duration + "s";

    container.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 500);
  }

  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 900);
  setInterval(spawnHeart, 2200);
}

/* -------------------------------- Timer ----------------------------------- */

function initTimer(){
  const els = {
    years: document.getElementById("t-years"),
    months: document.getElementById("t-months"),
    days: document.getElementById("t-days"),
    hours: document.getElementById("t-hours"),
    mins: document.getElementById("t-mins"),
    secs: document.getElementById("t-secs"),
  };
  const footnote = document.getElementById("timer-footnote");
  if (footnote) footnote.textContent = timerFootnote;
  if (!els.years) return;

  function pad(n){ return String(n).padStart(2, "0"); }

  function update(){
    const now = new Date();
    let diffMs = now - startDate;
    if (diffMs < 0) diffMs = 0;

    let totalSeconds = Math.floor(diffMs / 1000);
    const secs = totalSeconds % 60; totalSeconds = Math.floor(totalSeconds / 60);
    const mins = totalSeconds % 60; totalSeconds = Math.floor(totalSeconds / 60);
    const hours = totalSeconds % 24; totalSeconds = Math.floor(totalSeconds / 24);
    let days = totalSeconds;

    // Break days down into years / months / days using calendar math
    // for a more accurate "years, months, days" readout.
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let dayCount = now.getDate() - startDate.getDate();

    if (dayCount < 0){
      months -= 1;
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      dayCount += prevMonth.getDate();
    }
    if (months < 0){
      years -= 1;
      months += 12;
    }
    if (years < 0){ years = 0; months = 0; dayCount = 0; }

    els.years.textContent = pad(years);
    els.months.textContent = pad(months);
    els.days.textContent = pad(dayCount);
    els.hours.textContent = pad(hours);
    els.mins.textContent = pad(mins);
    els.secs.textContent = pad(secs);
  }

  update();
  setInterval(update, 1000);
}

/* ------------------------------- Reasons ---------------------------------- */

function initReasons(){
  const card = document.getElementById("reason-card");
  const textEl = document.getElementById("reason-text");
  const indexEl = document.getElementById("reason-index");
  const btn = document.getElementById("reason-btn");
  if (!card || !textEl) return;

  let lastIndex = -1;

  function showRandomReason(){
    if (!reasons.length) return;
    let i;
    do { i = Math.floor(Math.random() * reasons.length); }
    while (reasons.length > 1 && i === lastIndex);
    lastIndex = i;

    textEl.classList.add("fade");
    setTimeout(() => {
      textEl.textContent = reasons[i];
      indexEl.textContent = "#" + (i + 1);
      textEl.classList.remove("fade");
    }, 200);
  }

  showRandomReason();
  card.addEventListener("click", showRandomReason);
  card.addEventListener("keypress", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showRandomReason(); }
  });
  if (btn) btn.addEventListener("click", showRandomReason);
}

/* ------------------------------ Envelopes ---------------------------------- */

function initEnvelopes(){
  const buttons = document.querySelectorAll(".envelope");
  const modal = document.getElementById("envelope-modal");
  const closeBtn = document.getElementById("modal-close");
  const titleEl = document.getElementById("modal-title");
  const textEl = document.getElementById("modal-text");
  if (!modal) return;

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-msg");
      const msg = envelopeMessages[key];
      if (!msg) return;
      titleEl.textContent = msg.title;
      textEl.textContent = msg.text;
      openModal(modal);
    });
  });

  closeBtn.addEventListener("click", () => closeModal(modal));
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(modal); });
}

function openModal(modal){
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.addEventListener("keydown", escCloser);
  function escCloser(e){
    if (e.key === "Escape"){ closeModal(modal); document.removeEventListener("keydown", escCloser); }
  }
}

function closeModal(modal){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

/* -------------------------------- Gallery ----------------------------------- */

function initGallery(){
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  if (!galleryPhotos.length){
    grid.innerHTML = `<div class="gallery-placeholder">No photos yet — add some to the <code>images</code> folder and list them in the <code>galleryPhotos</code> array at the top of script.js.</div>`;
    return;
  }

  galleryPhotos.forEach(photo => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption || "A photo of us";
    img.loading = "lazy";
    item.appendChild(img);
    if (photo.caption){
      const cap = document.createElement("div");
      cap.className = "cap";
      cap.textContent = photo.caption;
      item.appendChild(cap);
    }
    grid.appendChild(item);
  });
}

/* ------------------------------ Bucket list ---------------------------------- */

function initBucketList(){
  const list = document.getElementById("bucket-list");
  const fill = document.getElementById("bucket-progress-fill");
  const label = document.getElementById("bucket-progress-label");
  if (!list) return;

  const storageKey = "foryou-bucketlist-done";
  let done = {};
  try { done = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch(e) { done = {}; }

  function render(){
    list.innerHTML = "";
    bucketListItems.forEach((text, i) => {
      const li = document.createElement("li");
      li.className = "bucket-item" + (done[i] ? " done" : "");
      li.innerHTML = `
        <span class="bucket-check">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </span>
        <span class="bucket-text">${escapeHtml(text)}</span>
      `;
      li.addEventListener("click", () => {
        done[i] = !done[i];
        try { localStorage.setItem(storageKey, JSON.stringify(done)); } catch(e){}
        render();
      });
      list.appendChild(li);
    });
    updateProgress();
  }

  function updateProgress(){
    const total = bucketListItems.length;
    const completed = Object.values(done).filter(Boolean).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    if (fill) fill.style.width = pct + "%";
    if (label) label.textContent = `${completed} of ${total} done`;
  }

  render();
}

function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* -------------------------------- Timeline ------------------------------------ */

function initTimeline(){
  const container = document.getElementById("timeline-list");
  if (!container) return;

  memories.forEach(mem => {
    const item = document.createElement("div");
    item.className = "timeline-item reveal";
    item.innerHTML = `
      <div class="timeline-date">${escapeHtml(mem.date)}</div>
      <h3 class="timeline-title">${escapeHtml(mem.title)}</h3>
      <p class="timeline-desc">${escapeHtml(mem.desc)}</p>
    `;
    container.appendChild(item);
  });
}

/* ------------------------------- Secret heart ---------------------------------- */

function initSecretHeart(){
  const heart = document.getElementById("secret-heart");
  const modal = document.getElementById("secret-modal");
  const closeBtn = document.getElementById("secret-close");
  const textEl = document.getElementById("secret-text");
  if (!heart || !modal) return;

  const secretMessage = "If you're reading this, you found the one thing on this page I didn't put a label on.\n\nSo here's the truth, unpolished and without a cute headline: you're the best part of my life, on the loudest days and the quietest ones. I built this whole page just to have one more way to say it.\n\nI love you — plainly, completely, and on purpose.";

  heart.addEventListener("click", () => {
    heart.textContent = "❤️";
    textEl.textContent = secretMessage;
    openModal(modal);
  });

  closeBtn.addEventListener("click", () => closeModal(modal));
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(modal); });
}

/* -------------------------------- Dot nav --------------------------------------- */

function initDotNav(){
  const dots = document.querySelectorAll(".dot");
  if (!dots.length) return;
  const sections = Array.from(dots).map(d => document.querySelector(d.getAttribute("href")));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = "#" + entry.target.id;
        dots.forEach(d => d.classList.toggle("active", d.getAttribute("href") === id));
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(sec => { if (sec) observer.observe(sec); });
}

/* ---------------------------- Reveal on scroll ------------------------------------ */

function initRevealOnScroll(){
  const targets = document.querySelectorAll(".glass, .envelope, .gallery-item, .timeline-item, .reason-card");
  targets.forEach(t => t.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}
