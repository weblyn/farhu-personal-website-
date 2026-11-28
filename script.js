
document.addEventListener("DOMContentLoaded", () => {

  /* MOBILE NAVIGATION */
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });

  /* FLOATING HEARTS */
  const floatingHearts = document.getElementById("floatingHearts");
  const heartSymbols = ["💜", "❤️", "🤍", "🩵", "🩷", "🧡", "💛", "💚"];

  function createFloatingHeart() {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = heartSymbols[
      Math.floor(Math.random() * heartSymbols.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (7 + Math.random() * 7) + "s";

    floatingHearts.appendChild(heart);

    setTimeout(() => heart.remove(), 15000);
  }

  setInterval(createFloatingHeart, 900);

  /* LOVE NOTE MODAL */
  const letterModal = document.getElementById("letterModal");
  const openLetter = document.getElementById("openLetter");
  const closeLetter = document.getElementById("closeLetter");

  openLetter.addEventListener("click", () => {
    letterModal.classList.remove("hidden");
  });

  closeLetter.addEventListener("click", () => {
    letterModal.classList.add("hidden");
  });

  letterModal.addEventListener("click", event => {
    if (event.target === letterModal) {
      letterModal.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      letterModal.classList.add("hidden");
    }
  });

  /* GIFT WONDERLAND */
  const surpriseBtn = document.getElementById("surpriseBtn");
  const surpriseGallery = document.getElementById("surpriseGallery");
  const giftBox = document.getElementById("giftBox");

  surpriseBtn.addEventListener("click", () => {
    if (!surpriseGallery.classList.contains("hidden")) return;

    giftBox.classList.add("opening");
    surpriseBtn.textContent = "Opening Your Gifts...";

    setTimeout(() => {
      surpriseGallery.classList.remove("hidden");
      surpriseBtn.textContent = "Your Gifts Are Here 💜";
      surpriseBtn.disabled = true;

      surpriseGallery.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      launchConfetti();
    }, 650);
  });

  /* SIMPLE CONFETTI EFFECT */
  function launchConfetti() {
    const symbols = ["❤️", "❤️", "❤️", "❤️", "❤️", "❤️"];

    for (let i = 0; i < 35; i++) {
      const particle = document.createElement("span");

      particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      particle.style.position = "fixed";
      particle.style.left = Math.random() * 100 + "vw";
      particle.style.top = "-30px";
      particle.style.zIndex = "300";
      particle.style.pointerEvents = "none";
      particle.style.fontSize = (15 + Math.random() * 18) + "px";
      particle.style.transition =
        "transform 2.5s ease-in, opacity 2.5s ease-in";

      document.body.appendChild(particle);

      requestAnimationFrame(() => {
        particle.style.transform =
          `translateY(${window.innerHeight + 80}px) rotate(${Math.random() * 500}deg)`;
        particle.style.opacity = "0";
      });

      setTimeout(() => particle.remove(), 2700);
    }
  }

  /* MOOD CORNER */
  const moodMessages = {
    happy: {
      emoji: "🌸",
      message: "Keep smiling, princess. Your smile makes the world a little brighter."
    },
    sad: {
      emoji: "🧸",
      message: "Take a deep breath. You deserve kindness, comfort and all the happiness in the world."
    },
    tired: {
      emoji: "🌙",
      message: "Rest a little, my princess. You don't have to do everything at once."
    },
    angry: {
      emoji: "💜",
      message: "Take your time. Breathe, relax and give yourself a little peace."
    },
    miss: {
      emoji: "🦋",
      message: "Sending you a little hug, a little smile and lots of love."
    }
  };

  const moodButtons = document.querySelectorAll(".mood-btn");
  const moodResult = document.getElementById("moodResult");

  moodButtons.forEach(button => {
    button.addEventListener("click", () => {
      moodButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      const selectedMood = moodMessages[button.dataset.mood];

      moodResult.innerHTML = `
        <span>${selectedMood.emoji}</span>
        <p>${selectedMood.message}</p>
      `;
    });
  });

  /* SECRET FANTASY WORLD */
  const unlockBtn = document.getElementById("unlockBtn");
  const secretInput = document.getElementById("secretInput");
  const secretError = document.getElementById("secretError");
  const secretMessage = document.getElementById("secretMessage");
  const secretLock = document.getElementById("secretLock");
  const treasureChest = document.getElementById("treasureChest");

  const secretPassword = "mypookie";

  function unlockFantasyWorld() {
    const enteredPassword = secretInput.value.trim().toLowerCase();

    if (enteredPassword === secretPassword) {
      secretError.classList.add("hidden");
      treasureChest.classList.add("opening");
      unlockBtn.textContent = "Unlocking Magic...";

      setTimeout(() => {
        secretLock.classList.add("hidden");
        secretMessage.classList.remove("hidden");

        launchConfetti();

        secretMessage.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }, 800);

    } else {
      secretError.classList.remove("hidden");
      secretInput.value = "";
      secretInput.focus();
    }
  }

  unlockBtn.addEventListener("click", unlockFantasyWorld);

  secretInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      unlockFantasyWorld();
    }
  });

  /* LOVE BUTTON */
  const loveButton = document.getElementById("loveButton");
  const loveFeedback = document.getElementById("loveFeedback");
  const heroLoveBtn = document.getElementById("heroLoveBtn");

  function sendLove() {
    loveFeedback.textContent = "A little love is on its way to you! 💗";
    launchConfetti();
  }

  loveButton.addEventListener("click", sendLove);
  heroLoveBtn.addEventListener("click", sendLove);

});
/* =========================================
   SECRET CINEMA ROOM
========================================= */

// Change your secret password here
const cinemaPassword = "farah";

// Elements
const cinemaEntry = document.getElementById("cinemaEntry");
const secretInput = document.getElementById("secretInput");
const unlockBtn = document.getElementById("unlockBtn");
const secretError = document.getElementById("secretError");
const secretMessage = document.getElementById("secretMessage");

// Unlock room
function unlockCinema() {
  const enteredPassword = secretInput.value.trim();

  if (
    enteredPassword.toLowerCase() ===
    cinemaPassword.toLowerCase()
  ) {
    secretError.classList.add("hidden");

    cinemaEntry.classList.add("hidden");
    secretMessage.classList.remove("hidden");

    secretMessage.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } else {
    secretError.classList.remove("hidden");
    secretInput.value = "";
    secretInput.focus();
  }
}

unlockBtn.addEventListener("click", unlockCinema);

secretInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    unlockCinema();
  }
});

// Scroll to gallery
const enterGalleryBtn = document.getElementById("enterGalleryBtn");
const cinemaGallery = document.getElementById("cinemaGallery");

enterGalleryBtn.addEventListener("click", function() {
  cinemaGallery.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

// Photo lightbox
const cinemaPhotos = document.querySelectorAll(".cinema-photo");
const cinemaLightbox = document.getElementById("cinemaLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

cinemaPhotos.forEach(function(photo) {
  photo.addEventListener("click", function() {

    lightboxImage.src = photo.dataset.photo;

    cinemaLightbox.classList.remove("hidden");

    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  cinemaLightbox.classList.add("hidden");

  lightboxImage.src = "";

  document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeLightbox);

cinemaLightbox.addEventListener("click", function(event) {
  if (event.target === cinemaLightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

// Secret letter
const letterBtn = document.getElementById("letterBtn");
const letterContent = document.getElementById("letterContent");

letterBtn.addEventListener("click", function() {

  letterContent.classList.toggle("hidden");

  letterBtn.innerHTML =
    letterContent.classList.contains("hidden")
      ? 'Read My Letter <span>♡</span>'
      : 'Close My Letter <span>×</span>';

});

// Final surprise
const finalBtn = document.getElementById("finalBtn");
const finalMessage = document.getElementById("finalMessage");

finalBtn.addEventListener("click", function() {

  finalMessage.classList.toggle("hidden");

  finalBtn.innerHTML =
    finalMessage.classList.contains("hidden")
      ? 'Play the Final Scene <span>→</span>'
      : 'Close the Final Scene <span>×</span>';

});

// Stop other videos when one starts
const cinemaVideos = document.querySelectorAll(
  "#secret video"
);

cinemaVideos.forEach(function(video) {

  video.addEventListener("play", function() {

    cinemaVideos.forEach(function(otherVideo) {

      if (otherVideo !== video) {
        otherVideo.pause();
      }

    });

  });

});