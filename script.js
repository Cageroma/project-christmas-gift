let lyricStartTime = 0;
const lyrics = [
  { time: 0, text: "Coldplay - Christmas Lights" },
  { time: 4, text: "♫⋆｡♪ ₊˚♬ ﾟ." },
  { time: 8, text: "‧₊˚♪ 𝄞₊˚⊹" },
  { time: 10, text: "⋆꙳•❅‧*₊⋆" },
  { time: 12, text: "˚♬ﾟ.🎄✨❄️☃️‧*₊⋆𝄞₊˚" },
  { time: 15, text: "𝄞 - ♫⋆｡♪ ₊" },
  { time: 17, text: "‧₊˚♪ 𝄞₊˚⊹" },
  { time: 19, text: "⋆꙳❅*°⋆❆.ೃ࿔*:･*❆ ₊⋆" },
  { time: 22, text: "Christmas night. Another fight" },
  { time: 26, text: "Tears we cried a flood" },
  { time: 29, text: "Got all kinds of poison in" },
  { time: 33, text: "Of poison in my blood" },
  { time: 37, text: "I took my feet to Oxford street" },
  { time: 41, text: "Trying to right a wrong" },
  { time: 44, text: "'Just walk away' those windows say" },
  { time: 48, text: "But I can't believe *he's* gone" },

  { time: 51, text: "When you're still waiting for the snow to fall" },
  { time: 55, text: "Doesn't really feel like Christmas at all" },

  { time: 59, text: "⋆꙳•❅‧*₊⋆" },
  { time: 61, text: "♫⋆｡♪ ₊˚♬ ﾟ." },
  { time: 63, text: "˚♬ﾟ.🎄✨❄️☃️‧*₊⋆𝄞₊˚" },
  { time: 66, text: "𝄞 - ♫⋆｡♪ ₊" },
  { time: 68, text: "‧₊˚♪ 𝄞₊˚⊹" },
  { time: 70, text: "⋆꙳❅*°⋆❆.ೃ࿔*:･*❆ ₊⋆" },

  { time: 72, text: "Up above candles on air flicker" },
  { time: 76, text: "Oh, they flicker, and they flow" },
  { time: 80, text: "And I'm up here holding onto" },
  { time: 83, text: "All those chandeliers of hope" },
  { time: 87, text: "And like some drunken Elvis singing" },
  { time: 90, text: "I go singing out of tune" },
  { time: 94, text: "Singing how I always loved you, darling" },
  { time: 99, text: "And I always will" },

  { time: 102, text: "Oh, when you're still waiting for the snow to fall" },
  { time: 106, text: "It doesn't really feel like Christmas at all" },
  { time: 110, text: "Still waiting for the snow to fall" },
  { time: 113, text: "It doesn't really feel like Christmas at all" },

  { time: 117, text: "⋆꙳•❅‧*₊⋆" },
  { time: 119, text: "♫⋆｡♪ ₊˚♬ ﾟ." },
  { time: 121, text: "˚♬ﾟ.🎄✨❄️☃️‧*₊⋆𝄞₊˚" },

  { time: 133, text: "Those Christmas lights" },
  { time: 137, text: "Light up the street" },
  { time: 140, text: "Down where the sea and city meet" },
  { time: 146, text: "May all your troubles soon be gone" },
  { time: 151, text: "Oh, Christmas lights keep shining on" },

  { time: 157, text: "Those Christmas lights" },
  { time: 160, text: "Light up the street" },
  { time: 163, text: "Maybe they'll bring *him* back to me" },
  { time: 169, text: "And then all my troubles will be gone" },
  { time: 175, text: "Oh, Christmas lights keep shining on" },

  { time: 183, text: "ᯓ♪ ♪ ♪ ♪ ♪ ♪ ♪ ♪ ♪" },
  { time: 186, text: "ᯓ♪ ♪ ♪ ♪ ♪ ♪ ♪ ♪ ♪" },
  { time: 189, text: "ᯓ♪ ♪ ♪ ♪ ♪ ♪ ♪ ♪ ♪" },

  { time: 193, text: "Oh, oh, oh, oh, oh, oh, oh, oh" },

  { time: 204, text: "Oh, Christmas lights" },
  { time: 208, text: "Light up the street" },
  { time: 211, text: "Light up the fireworks in me" },
  { time: 217, text: "May all your troubles soon be gone" },
  { time: 223, text: "Those Christmas lights keep shining on" },
  { time: 230, text: "Happy Christmas! 🤗✨" },
  { time: 233, text: "I love you!🫣"},
];
function checkPassword() {
  const input = document.getElementById("password-input").value;
  const correctPassword = "our_second_christmas";
  const errorBox = document.getElementById("password-error");
  const inputField = document.getElementById("password-input");
  if (input === correctPassword) {
    document.getElementById("password-screen").style.display = "none";
    document.getElementById("protected-content").style.display = "block";
  } else {
    // show red popup
    errorBox.style.opacity = "1";
    errorBox.style.transform = "translateY(0)";
    // 🔴 shake the input
    inputField.style.animation = "shake 0.3s";
    setTimeout(() => {
      inputField.style.animation = "";
    }, 300);
    // hide popup after 2s
    setTimeout(() => {
      errorBox.style.opacity = "0";
      errorBox.style.transform = "translateY(-5px)";
    }, 2000);
  }
}
let currentlyOpen = null;
function openLetter(number) {
  // If the same letter is open, close it
  if (currentlyOpen === number) {
    closeLetter(number);
    return;
  }
  // Close any open letter
  if (currentlyOpen !== null) {
    document
      .getElementById("letter-" + currentlyOpen)
      .classList.add("hidden");
  }
  // Open selected letter
  document
    .getElementById("letter-" + number)
    .classList.remove("hidden");
  currentlyOpen = number;
}
function closeLetter(number) {
  document
    .getElementById("letter-" + number)
    .classList.add("hidden");
  currentlyOpen = null;
}
const musicBtn = document.getElementById('music-btn');
const music = document.getElementById('background-music');
const musicText = document.getElementById('music-text');
const musicIcon = document.getElementById('music-icon');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (!isPlaying) {
    music.play();
    startLyrics();
    startStars();
    musicText.textContent = 'Pause music';
    musicIcon.textContent = '⏸️';
  } else {
    music.pause();
    stopLyrics();
    stopStars();
    lyricsContainer.style.opacity = '0';
    musicText.textContent = 'Play music';
    musicIcon.textContent = '🎵';
  }
  isPlaying = !isPlaying;
});
music.addEventListener('ended', () => {
  stopLyrics();
  stopStars();
  lyricsContainer.style.opacity = '0';
  isPlaying = false;
  musicText.textContent = 'Play music again';
  musicIcon.textContent = '🎵';
});

const lyricsContainer = document.getElementById('lyrics-container');

function showLyric(text) {
  lyricsContainer.innerHTML = '';
  lyricsContainer.style.opacity = '1';
  const line = document.createElement('div');
  line.className = 'lyric-line';
  // split text into words first
  const words = text.split(' ');
  let letterIndex = 0; // total letters, for animationDelay
  words.forEach(word => {
    const isHighlight = word.startsWith('*') && word.endsWith('*');
    const cleanWord = isHighlight ? word.slice(1, -1) : word;
    [...cleanWord].forEach(char => {
      const span = document.createElement('span');
      span.className = 'lyric-letter';
      if (isHighlight) span.classList.add('highlight');
      span.innerHTML = char === ' ' ? '&nbsp;' : char;
      span.style.animationDelay = `${letterIndex * 0.08}s`;
      line.appendChild(span);
      letterIndex++;
    });
    // add a space after the word
    const spaceSpan = document.createElement('span');
    spaceSpan.innerHTML = '&nbsp;';
    spaceSpan.style.animationDelay = `${letterIndex * 0.08}s`;
    line.appendChild(spaceSpan);
    letterIndex++;
  });
  lyricsContainer.appendChild(line);
}

let lyricTimers = [];
function startLyrics() {
  stopLyrics(); // clear old timers
  const currentTime = music.currentTime;
  lyrics.forEach(line => {
    if (line.time >= currentTime) {
      const delay = (line.time - currentTime) * 1000;
      const timer = setTimeout(() => {
        showLyric(line.text);
      }, delay);
      lyricTimers.push(timer);
    }
  });
}
function stopLyrics() {
  lyricTimers.forEach(timer => clearTimeout(timer));
  lyricTimers = [];
}
music.addEventListener('ended', () => {
  stopLyrics();
  lyricsContainer.style.opacity = '0';

  isPlaying = false;
  musicText.textContent = 'Play music again';
  musicIcon.textContent = '🎵';
});

const starsContainer = document.getElementById('stars-container');
let starInterval;

function createStar() {
  const star = document.createElement('div');
  star.className = 'star';
  // random position
  star.style.top = `${Math.random() * 100}%`;
  star.style.left = `${Math.random() * 100}%`;
  // random type: dot or star emoji
  if (Math.random() < 0.3) { // 30% chance for emoji star
    star.textContent = '✨';
    star.style.width = 'auto';
    star.style.height = 'auto';
    star.style.fontSize = `${Math.random() * 20 + 6}px`; // 6px to 18px
    star.style.background = 'transparent';
  } else {
    // small dot
    star.style.width = `${Math.random() * 8 + 3}px`; // 2-5px
    star.style.height = star.style.width;
    star.style.background = '#fff8b0';
    star.style.borderRadius = '50%';
  }
  starsContainer.appendChild(star);
  // remove after 1-1.5s
  setTimeout(() => {
    star.remove();
  }, Math.random() * 600 + 1000); // random duration 1-1.5s
}

function startStars() {
  // create a star every 200-500ms at random
  starInterval = setInterval(() => {
    const starsCount = starsContainer.childElementCount;
    if (starsCount < 30) { // max 10 stars at a time
      createStar();
    }
  }, Math.random() * 1000 + 200); // random interval between 200-500ms
}
function stopStars() {
  clearInterval(starInterval);
  // remove remaining stars
  starsContainer.innerHTML = '';
}
const bgContainer = document.getElementById('background-animation');
const items = ['❄️', '✨', '🎁', '🎄', '💛']; // snowflakes, stars, gifts

function createFallingItem() {
  const item = document.createElement('div');
  item.className = 'falling-item';
  item.textContent = items[Math.floor(Math.random() * items.length)];
  item.style.left = `${Math.random() * 100}%`;
  item.style.fontSize = `${Math.random() * 10 + 14}px`; // 14px–24px
  item.style.opacity = `${Math.random() * 0.3 + 0.4}`;  // 0.4–0.7 opacity
  item.style.animationDuration = `${Math.random() * 3 + 4}s`; // 4–7s
  bgContainer.appendChild(item);
  setTimeout(() => {
    item.remove();
  }, parseFloat(item.style.animationDuration) * 1000);
}
// Start the animation immediately and continuously
setInterval(() => {
  createFallingItem();
}, Math.random() * 400 + 300); // spawn every 0.3–0.7s
