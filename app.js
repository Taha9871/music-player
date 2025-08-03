const container = document.querySelector(".container");
const image = document.querySelector("#music-image");
const title = document.querySelector("#music-details .title");
const singer = document.querySelector("#music-details .singer");
const play = document.querySelector("#controls #play");
const prev = document.querySelector("#controls #prev");
const next = document.querySelector("#controls #next");
const duration = document.querySelector("#duration");
const audio = document.querySelector("#audio");
const currentTime = document.querySelector("#current-time");


const player = new MusicPlayer(musicList);

window.addEventListener("load", () => {
    let music = player.getMusic();
    displayMusic(music);
});

function displayMusic(music) {
    title.innerText = music.getName();
    singer.innerText = music.singer;
    image.src = music.img.startsWith("http") ? music.img : "img/" + music.img;
    audio.src = music.file.startsWith("http") ? music.file : "mp3/" + music.file;
}

play.addEventListener("click", () => {
    const isMusicPlay = container.classList.contains("playing");
    isMusicPlay ? pauseMusic() : playMusic();

});

prev.addEventListener("click", () => {
   prevMusic(); 
});

next.addEventListener("click", () => {
   nextMusic(); 
});

function prevMusic() {
    player.prev();
    let music = player.getMusic();
    displayMusic(music);
    playMusic(); 
}

function nextMusic() {
    player.next();
    let music = player.getMusic();
    displayMusic(music);
    playMusic(); 
}

 function pauseMusic() {
    container.classList.remove("playing");
    play.classList = "fa-solid fa-play";
    audio.pause();
}

function playMusic() {
    container.classList.add("playing");
    play.classList = "fa-solid fa-pause";
    audio.play();
}

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = calculateTime(audio.duration);
});

function calculateTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const paddedSeconds = seconds < 10 ? `0${seconds}` : seconds;
     return `${minutes}:${paddedSeconds}`; 
}

audio.addEventListener("timeupdate", () => {
    const progressBar = document.querySelector("#progress-bar");
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progressPercent;
    currentTime.textContent = calculateTime(audio.currentTime);
});

const progressBar = document.querySelector("#progress-bar");

progressBar.addEventListener("input", (e) => {
    const value = e.target.value;
    const newTime = (value/100)* audio.duration;
    audio.currentTime = newTime;
});

const addMusicBtn = document.querySelector("#add-music");

addMusicBtn.addEventListener("click", () => {
    const title = prompt("Enter song title");
    const singer = prompt("Enter artist name");
    const fileLink = prompt("Enter music file link(only mp3)");
    const imageLink = prompt("Enter image link(optional)");

    if (!title || !singer || !fileLink) {
        alert("All fields must be filled");
        return;
    }

    const newMusic = new Music(
        title,
        singer,
        imageLink || "default.jpg",
        fileLink
    );
    musicList.push(newMusic);
    alert(`Music added: ${title}`);
});

const deleteMusicBtn = document.querySelector("#delete-music");

deleteMusicBtn.addEventListener("click", () => {
    const currentMusic = player.getMusic();

    const confirmDelete = confirm(`Are you sure you want to delete: "${currentMusic.title}"?`);

    if(confirmDelete) {
        musicList.splice(player.index, 1);


    if (musicList.length === 0) {
        audio.pause();
        title.innerText = "No music available";
        singer.innerText = "";
        image.src = "";
        duration.innerText = "0:00";
        currentTime.innerText = "0:00";
        container.classList.remove("playing");
        return;
    }    

    if(player.index >= musicList.length) {
        player.index = 0;
    }

    const nextMusic = player.getMusic();
    displayMusic(nextMusic);
    playMusic();

    alert("Music deleted");
    }
});