const songs = [
  { title: "A Stroll", src: "a-stroll.mp3", cover: "pic1.avif" },
  { title: "Claim to Fame", src: "claim-to-fame.mp3", cover: "pic2.jpg" },
  { title: "Overboard", src: "overboard.mp3", cover: "pic3.webp" },
  { title: "Pawn", src: "pawn.mp3", cover: "pic4.jpeg" },
  { title: "Purple Desire", src: "purple-desire.mp3", cover: "pic5.jpg" }
];

let index = 0;
let repeat = false;

/* ELEMENTS */
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const progress = document.getElementById("progress");
const currentEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const volumeBox = document.getElementById("volumeBox");
const speedBox = document.getElementById("speedBox");
const volValue = document.getElementById("volValue");
const speedValue = document.getElementById("speedValue");
const playlistBox = document.getElementById("playlistBox");
const playlist = document.getElementById("playlist");
const player = document.querySelector(".player");

/* INIT */
loadSong(index);
createPlaylist();
audio.volume = 0.5;

/* LOAD SONG */
function loadSong(i) {
  audio.src = songs[i].src;
  audio.load();
  cover.src = songs[i].cover;
  title.innerText = songs[i].title;
  updatePlaylist();
}

/* PLAY / PAUSE */
playBtn.onclick = () => {
  if (audio.paused) audio.play();
  else audio.pause();
};

audio.onplay = () => {
  playBtn.innerText = "⏸";
  player.classList.add("playing");
};

audio.onpause = () => {
  playBtn.innerText = "▶";
  player.classList.remove("playing");
};

/* NEXT / PREV */
function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
}

function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
}

/* SHUFFLE */
function shuffleSong() {
  index = Math.floor(Math.random() * songs.length);
  loadSong(index);
  audio.play();
}

/* REPEAT */
function toggleRepeat() {
  repeat = !repeat;
  document.getElementById("repeatBtn").style.color =
    repeat ? "yellow" : "white";
}

audio.onended = () => repeat ? audio.play() : nextSong();

/* PROGRESS */
audio.ontimeupdate = () => {
  if (!audio.duration) return;
  progress.style.width =
    (audio.currentTime / audio.duration) * 100 + "%";
  currentEl.innerText = format(audio.currentTime);
};

audio.onloadedmetadata = () => {
  durationEl.innerText = format(audio.duration);
};

function setProgress(e) {
  audio.currentTime =
    (e.offsetX / e.currentTarget.clientWidth) * audio.duration;
}

/* VOLUME */
function toggleVolume() {
  volumeBox.style.display =
    volumeBox.style.display === "block" ? "none" : "block";
  speedBox.style.display = "none";
}

function setVolume(v) {
  audio.volume = v;
  volValue.innerText = Math.round(v * 100) + "%";
}

/* SPEED */
function toggleSpeed() {
  speedBox.style.display =
    speedBox.style.display === "block" ? "none" : "block";
  volumeBox.style.display = "none";
}

function setSpeed(v) {
  audio.playbackRate = v;
  speedValue.innerText = v + "x";
}

/* PLAYLIST */
function togglePlaylist() {
  playlistBox.style.display =
    playlistBox.style.display === "block" ? "none" : "block";
}

function createPlaylist() {
  songs.forEach((song, i) => {
    const li = document.createElement("li");
    li.innerText = song.title;
    li.onclick = () => {
      index = i;
      loadSong(index);
      audio.play();
    };
    playlist.appendChild(li);
  });
}

function updatePlaylist() {
  document.querySelectorAll("#playlist li").forEach((li, i) => {
    li.classList.toggle("active", i === index);
  });
}

/* TIME FORMAT */
function format(t) {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
