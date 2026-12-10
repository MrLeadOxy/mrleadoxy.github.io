"use strict";

// Songs are stored in the MAIN GitHub folder.
const playlist = [
  {
    title: "248",
    artist: "Lil Durk",
    file: "248.mp3",
    art: "D",
    lyrics: ""
  },
  {
    title: "FaceTime",
    artist: "King Von",
    file: "facetime.mp3",
    art: "V",
    lyrics: ""
  },
  {
    title: "Opps On Deck",
    artist: "VonOff1700",
    file: "opps-on-deck.mp3",
    art: "1700",
    lyrics: ""
  }
];

const $ = id => document.getElementById(id);
const audio = $("audio");
const player = document.querySelector(".player");
const vinyl = $("vinyl");

let index = 0;
let seeking = false;

function time(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  return `${Math.floor(seconds / 60)}:${String(
    Math.floor(seconds % 60)
  ).padStart(2, "0")}`;
}

function render(autoplay = false) {
  const track = playlist[index];

  $("song").textContent = track.title;
  $("artist").textContent = track.artist;
  $("art").textContent = track.art;

  $("track-number").textContent =
    `${String(index + 1).padStart(2, "0")} / ${String(playlist.length).padStart(2, "0")}`;

  $("lyrics-text").textContent =
    track.lyrics ||
    "Lyrics for this track will appear here.";

  audio.src = track.file;
  audio.load();

  $("play").textContent = "▶";
  $("play-state").textContent = "TAP TO PLAY";
  $("progress").value = 0;
  $("current").textContent = "0:00";
  $("duration").textContent = "0:00";

  player?.classList.remove("is-playing");
  vinyl?.classList.remove("playing");

  if (autoplay) {
    audio.play().catch(() => {});
  }
}

// Random song when clicking next
function next() {
  let n = index;

  while (n === index) {
    n = Math.floor(Math.random() * playlist.length);
  }

  index = n;
  render(true);
}

// Previous song
function previous() {
  index = (index - 1 + playlist.length) % playlist.length;
  render(true);
}

// Play / pause
$("play").addEventListener("click", () => {
  if (audio.paused) {
    audio.play().catch(() => {});
  } else {
    audio.pause();
  }
});

$("next").addEventListener("click", next);
$("prev").addEventListener("click", previous);

// Playing effects
audio.addEventListener("play", () => {
  $("play").textContent = "Ⅱ";
  $("play-state").textContent = "NOW PLAYING";

  player?.classList.add("is-playing");
  vinyl?.classList.add("playing");
});

audio.addEventListener("pause", () => {
  $("play").textContent = "▶";
  $("play-state").textContent = "PAUSED";

  player?.classList.remove("is-playing");
  vinyl?.classList.remove("playing");
});

// Automatically switch when a song ends
audio.addEventListener("ended", next);

// Duration
audio.addEventListener("loadedmetadata", () => {
  $("duration").textContent = time(audio.duration);
});

// Progress bar
audio.addEventListener("timeupdate", () => {
  if (!seeking && audio.duration) {
    $("progress").value =
      Math.round(audio.currentTime / audio.duration * 1000);
  }

  $("current").textContent = time(audio.currentTime);
});

$("progress").addEventListener("input", () => {
  seeking = true;
});

$("progress").addEventListener("change", event => {
  if (audio.duration) {
    audio.currentTime =
      Number(event.target.value) / 1000 * audio.duration;
  }

  seeking = false;
});

// Load first song
render();
