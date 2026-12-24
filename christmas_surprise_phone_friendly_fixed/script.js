const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const content = {
  "intro": "A special Christmas message, made just for you... ❤️",
  "welcomeTitle": "To my dearest baby ❤️",
  "welcomeMessage": "In this special Christmas season, I wanted to create something little and meaningful for you. I hope it brings a smile to your face and reminds you that you are someone special.",
  "letter": "Merry Christmas, baby! ❤️🎄\n\nI hope this Christmas brings you endless happiness, beautiful moments, and everything your heart wishes for. No matter how things are between us right now, you'll always be someone special to me. ❤️✨\n\nI know I've made a lot of mistakes this year, and I'm truly sorry for the times I hurt you, disappointed you, and made you feel anything less than special. I never wanted to be the reason for your sadness.\n\nI genuinely hope you have a beautiful Christmas filled with peace, love, happiness, and countless reasons to smile. You deserve all the beautiful things life has to offer. ❤️",
  "futureMessage": "Whatever the future brings, I hope it gives you happiness, peace, good health and beautiful opportunities. Keep smiling and never stop believing in yourself. ❤️",
  "finalMessage": "May your Christmas be filled with warmth, laughter, love and unforgettable moments. I hope every little wish in your heart comes true.",
  "lastMessage": "Merry Christmas baby❤️🎄\n\nI hope this Christmas brings you endless happiness, beautiful moments, and everything your heart wishes for. No matter how things are between us right now, you'll always be someone special to me.\n\nI know me year eke mn godak waradi kra oyata. Christmas ekath epa wena dewal kre. I'm truly sorry, baby. ❤️\n\nMama hithuwa me Christmas eka oyata special deyak hari karala sathutu karanna. But anthimata mn oyata dukak dunna.\n\nSo baby, I TRULY LOVE YOU AND MISS YOU SOO MUCH. ✨❤️\n\nMerry Christmas, baby! ✨❤️",
  "gallery": [
    {
      "image": "welcome.jpg",
      "caption": "A special memory ❤️"
    },
    {
      "image": "1.jpg",
      "caption": "A moment to remember ✨"
    },
    {
      "image": "2.jpg",
      "caption": "A beautiful little memory"
    },
    {
      "image": "3.jpg",
      "caption": "Something worth remembering ❤️"
    },
    {
      "image": "4.jpg",
      "caption": "A little moment of happiness"
    }
  ],
  "story": [
    {
      "title": "The beginning ❤️",
      "text": "Some people enter our lives and become unforgettable."
    },
    {
      "title": "Beautiful memories ✨",
      "text": "The little moments can sometimes mean the most."
    },
    {
      "title": "Today 🎄",
      "text": "A little Christmas surprise, made with care."
    }
  ],
  "gifts": [
    "🎄 Your gift is a wish for endless happiness and beautiful days.",
    "💌 Your gift is a reminder that you are truly special.",
    "⭐ Your gift is a wish for peace, success and a bright future."
  ],
  "wishes": [
    "May your heart always find reasons to smile. ❤️",
    "May this Christmas bring you peace and happiness. 🎄",
    "May all your beautiful dreams come true. ✨",
    "You deserve kindness, love and wonderful memories. 💗",
    "May the coming year be full of beautiful opportunities. ⭐"
  ]
};
let currentPage = 1;
let musicPlaying = false;
let wishIndex = 0;

const totalPages = 12;

function loadContent() {
  // Content is embedded in this file so the pages work even when opened
  // directly on a phone or computer without fetching a separate JSON file.
  applyContent();
}

function applyContent() {
  $$("[data-content]").forEach((element) => {
    const key = element.dataset.content;

    if (content[key]) {
      element.textContent = content[key];
    }
  });

  $("#letterText").textContent = content.letter || "";

  createGallery();
  createStory();
}

function createGallery() {
  const gallery = $("#gallery");

  if (!gallery || !Array.isArray(content.gallery)) return;

  gallery.innerHTML = "";

  content.gallery.forEach((item) => {
    const card = document.createElement("div");
    card.className = "photo-card";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.caption || "Christmas memory";
    image.loading = "lazy";

    image.onerror = () => {
      image.remove();
      card.classList.add("photo-missing");
      const missing = document.createElement("div");
      missing.className = "photo-missing-icon";
      missing.textContent = "📷";
      missing.setAttribute("aria-label", "Add your memory photo");
      card.insertBefore(missing, caption);
    };

    const caption = document.createElement("span");
    caption.textContent = item.caption || "";

    card.append(image, caption);
    gallery.appendChild(card);
  });
}

function createStory() {
  const storyList = $("#storyList");

  if (!storyList || !Array.isArray(content.story)) return;

  storyList.innerHTML = "";

  content.story.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "story-item";

    const title = document.createElement("strong");
    title.textContent = item.title;

    const text = document.createElement("p");
    text.textContent = item.text;

    wrapper.append(title, text);
    storyList.appendChild(wrapper);
  });
}

function showPage(pageNumber) {
  currentPage = Math.max(1, Math.min(totalPages, pageNumber));

  $$(".page").forEach((page) => {
    page.classList.remove("active");
  });

  const selectedPage = $("#page" + currentPage);

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  $("#pageCount").textContent =
    String(currentPage).padStart(2, "0") + " / " + totalPages;

  $("#backButton").style.visibility =
    currentPage === 1 ? "hidden" : "visible";

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (currentPage !== 6) {
    $("#memoryVideo").pause();
  }
}

$$("[data-next]").forEach((button) => {
  button.addEventListener("click", () => {
    showPage(currentPage + 1);
  });
});

$("#backButton").addEventListener("click", () => {
  showPage(currentPage - 1);
});

$("#restartButton").addEventListener("click", () => {
  showPage(1);
});

$("#letterButton").addEventListener("click", () => {
  $("#letterText").classList.add("revealed");
  $("#letterButton").textContent = "Letter opened ❤️";
});

$("#wishButton").addEventListener("click", () => {
  const wishes = content.wishes || [];

  if (!wishes.length) return;

  $("#wishBox").textContent =
    wishes[wishIndex % wishes.length];

  wishIndex++;
});

$$("[data-gift]").forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.gift);
    const gifts = content.gifts || [];

    $("#giftResult").textContent =
      gifts[index] || "A little Christmas surprise for you! ❤️";

    $$(".gift").forEach((gift) => {
      gift.style.opacity = ".55";
      gift.style.transform = "scale(1)";
    });

    button.style.opacity = "1";
    button.style.transform = "scale(1.08)";
  });
});

const music = $("#backgroundMusic");

$("#musicButton").addEventListener("click", async () => {
  try {
    if (musicPlaying) {
      music.pause();
      musicPlaying = false;
      $("#musicButton").textContent = "♫ Play music";
    } else {
      await music.play();
      musicPlaying = true;
      $("#musicButton").textContent = "♫ Pause music";
    }
  } catch (error) {
    console.error("Music playback error:", error);
    alert("Music could not play. Check that music.mp3 exists.");
  }
});

function createSnow() {
  const layer = $("#snowLayer");
  const symbols = ["❄", "❅", "❆", "•"];

  for (let i = 0; i < 55; i++) {
    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = 8 + Math.random() * 13 + "px";
    snow.style.animationDuration = 7 + Math.random() * 12 + "s";
    snow.style.animationDelay = Math.random() * -15 + "s";

    layer.appendChild(snow);
  }
}

$("#cartoonImage").addEventListener("error", () => {
  console.error("cartoon-couple.png could not be found.");
});

$("#memoryVideo").addEventListener("error", () => {
  console.error("video.mp4 could not be played. Check the video format.");
});

createSnow();
loadContent();
showPage(1);

