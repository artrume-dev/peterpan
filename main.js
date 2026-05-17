const VIDEO_URL = "https://geo.dailymotion.com/player.html?video=x9aovve";

const lyricLines = [
  { start: 0.9, end: 1.8, text: "We're mean" },
  { start: 1.8, end: 2.8, text: "We're strong" },
  { start: 2.8, end: 3.8, text: "We're tough" },
  { start: 3.8, end: 6.2, text: "We're made of nasty stuff" },
  { start: 6.2, end: 8.0, text: "It's what we do" },
  { start: 8.8, end: 9.8, text: "We're brave" },
  { start: 9.8, end: 10.8, text: "We're bad" },
  { start: 10.8, end: 11.8, text: "We're fierce" },
  { start: 11.8, end: 14.4, text: "We haven't shaved for years" },
  { start: 14.4, end: 16.2, text: "The pirate crew" },
  { start: 17.2, end: 20.9, text: "Never underestimate the methods we can demonstrate" },
  { start: 20.9, end: 24.4, text: "To conquer and eliminate 'em one by one" },
  { start: 24.4, end: 26.5, text: "We'll string 'em up, we'll cut 'em down" },
  { start: 26.5, end: 28.8, text: "They'll walk the plank, we'll watch 'em drown" },
  { start: 28.8, end: 31.0, text: "We won't give up, we won't give in" },
  { start: 31.0, end: 33.5, text: "Till everybody knows that we're the" },
  { start: 33.5, end: 38.0, text: "Most outrageous pirates of the sea" },
  { start: 39.0, end: 39.9, text: "We fight" },
  { start: 39.9, end: 40.8, text: "We grunt" },
  { start: 40.8, end: 41.7, text: "We spit" },
  { start: 41.7, end: 44.1, text: "We're rather proud of it" },
  { start: 44.1, end: 46.0, text: "It's what we do" },
  { start: 46.8, end: 47.8, text: "We climb" },
  { start: 47.8, end: 48.8, text: "We scrub" },
  { start: 48.8, end: 49.8, text: "We cook" },
  { start: 49.8, end: 52.2, text: "We're never off the hook" },
  { start: 52.2, end: 54.1, text: "The pirate crew" },
  { start: 55.1, end: 58.8, text: "Never underestimate the methods we can demonstrate" },
  { start: 58.8, end: 62.3, text: "To conquer and eliminate 'em one by one" },
  { start: 62.3, end: 64.4, text: "We'll string 'em up, we'll cut 'em down" },
  { start: 64.4, end: 66.7, text: "They'll walk the plank, we'll watch 'em drown" },
  { start: 66.7, end: 68.9, text: "We won't give up, we won't give in" },
  { start: 68.9, end: 71.4, text: "Till everybody knows that we're the" },
  { start: 71.4, end: 75.9, text: "Most outrageous pirates of the sea" },
  { start: 76.7, end: 77.7, text: "We're mean" },
  { start: 77.7, end: 78.7, text: "We're strong" },
  { start: 78.7, end: 79.7, text: "We're tough" },
  { start: 79.7, end: 82.2, text: "We're made of nasty stuff" },
  { start: 82.2, end: 84.0, text: "It's what we do" },
  { start: 84.8, end: 85.8, text: "We're brave" },
  { start: 85.8, end: 86.8, text: "We're bad" },
  { start: 86.8, end: 87.8, text: "We're fierce" },
  { start: 87.8, end: 90.4, text: "We haven't shaved for years" },
  { start: 90.4, end: 92.2, text: "The pirate crew" },
  { start: 93.0, end: 96.7, text: "Never underestimate the methods we can demonstrate" },
  { start: 96.7, end: 100.2, text: "To conquer and eliminate 'em one by one" },
  { start: 100.2, end: 102.3, text: "We'll string 'em up, we'll cut 'em down" },
  { start: 102.3, end: 104.6, text: "They'll walk the plank, we'll watch 'em drown" },
  { start: 104.6, end: 106.8, text: "We won't give up, we won't give in" },
  { start: 106.8, end: 109.3, text: "Till everybody knows that we're the" },
  { start: 109.3, end: 112.0, text: "Most outrageous, so audacious" },
  { start: 112.0, end: 114.7, text: "You-can't-tame-us, try-and-change-us" },
  { start: 114.7, end: 119.5, text: "We're the famous pirates of the sea" },
];

const currentLine = document.querySelector("#current-line");
const nextLine = document.querySelector("#next-line");
const countdown = document.querySelector("#countdown");
const video = document.querySelector("#pirate-video");
const startButton = document.querySelector("#start-button");
const pauseButton = document.querySelector("#pause-button");
const restartButton = document.querySelector("#restart-button");
const backButton = document.querySelector("#back-button");
const forwardButton = document.querySelector("#forward-button");
const offsetSlider = document.querySelector("#offset-slider");
const offsetOutput = document.querySelector("#offset-output");
const transcriptList = document.querySelector("#transcript-list");

let animationFrame = 0;
let isRunning = false;
let startClock = 0;
let pausedAt = 0;
let offset = Number(offsetSlider.value);
let lastLineIndex = -1;

const timedLyrics = lyricLines.map((line) => {
  const words = line.text.split(/\s+/);
  const duration = line.end - line.start;
  const wordDuration = duration / words.length;

  return {
    ...line,
    words: words.map((word, index) => ({
      word,
      start: line.start + index * wordDuration,
      end: line.start + (index + 1) * wordDuration,
    })),
  };
});

function formatTime(seconds) {
  const safeSeconds = Math.max(seconds, 0);
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = Math.floor(safeSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function renderTranscript() {
  transcriptList.innerHTML = timedLyrics
    .map((line) => `<li><time>${formatTime(line.start)}</time> ${line.text}</li>`)
    .join("");
}

function getLyricTime() {
  if (!isRunning) {
    return pausedAt + offset;
  }

  return (performance.now() - startClock) / 1000 + offset;
}

function findActiveLineIndex(time) {
  return timedLyrics.findIndex((line) => time >= line.start && time < line.end);
}

function renderActiveLine(line, time) {
  currentLine.innerHTML = line.words
    .map(({ word, start, end }) => {
      const state = time >= end ? "is-sung" : time >= start ? "is-active" : "";
      return `<span class="word ${state}">${word}</span>`;
    })
    .join(" ");
}

function updateCaption() {
  const time = getLyricTime();
  const activeLineIndex = findActiveLineIndex(time);
  const nextTimedLine = timedLyrics.find((line) => line.start > time);

  if (time < timedLyrics[0].start) {
    countdown.textContent = `Lyrics in ${(timedLyrics[0].start - time).toFixed(1)}s`;
    currentLine.textContent = "Get ready...";
    nextLine.textContent = timedLyrics[0].text;
  } else if (activeLineIndex === -1) {
    countdown.textContent = nextTimedLine ? "Instrumental break" : "Finished";
    currentLine.textContent = nextTimedLine ? "♪" : "Pirates of the sea";
    nextLine.textContent = nextTimedLine ? nextTimedLine.text : "";
  } else {
    const line = timedLyrics[activeLineIndex];
    countdown.textContent = formatTime(time);

    if (activeLineIndex !== lastLineIndex) {
      currentLine.innerHTML = "";
      lastLineIndex = activeLineIndex;
    }

    renderActiveLine(line, time);
    nextLine.textContent = timedLyrics[activeLineIndex + 1]?.text ?? "";
  }

  if (isRunning) {
    animationFrame = requestAnimationFrame(updateCaption);
  }
}

function reloadVideoWithAutoplay() {
  video.src = `${VIDEO_URL}&autoplay=1`;
}

function startLyrics({ restart = false } = {}) {
  cancelAnimationFrame(animationFrame);

  if (restart) {
    pausedAt = 0;
    lastLineIndex = -1;
    reloadVideoWithAutoplay();
  }

  startClock = performance.now() - pausedAt * 1000;
  isRunning = true;
  updateCaption();
}

function pauseLyrics() {
  if (!isRunning) {
    return;
  }

  pausedAt = Math.max(getLyricTime() - offset, 0);
  isRunning = false;
  cancelAnimationFrame(animationFrame);
  countdown.textContent = `${formatTime(getLyricTime())} paused`;
}

function restartLyrics() {
  offset = Number(offsetSlider.value);
  startLyrics({ restart: true });
}

function setOffset(nextOffset) {
  offset = Math.max(-6, Math.min(6, Number(nextOffset.toFixed(2))));
  offsetSlider.value = offset.toString();
  offsetOutput.textContent = `${offset.toFixed(2)}s`;
  cancelAnimationFrame(animationFrame);
  updateCaption();
}

startButton.addEventListener("click", () => {
  if (!isRunning && pausedAt > 0) {
    startLyrics();
    return;
  }

  restartLyrics();
});

pauseButton.addEventListener("click", pauseLyrics);
restartButton.addEventListener("click", restartLyrics);
backButton.addEventListener("click", () => setOffset(offset - 0.25));
forwardButton.addEventListener("click", () => setOffset(offset + 0.25));
offsetSlider.addEventListener("input", (event) => setOffset(Number(event.target.value)));

renderTranscript();
setOffset(offset);
