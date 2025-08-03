class MusicPlayer {
    constructor(musicList) {
        this.musicList = musicList;
        this.index = 1;
    }

    getMusic() {
        return this.musicList[this.index];
    }

    next() {
        this.index = (this.index + 1) % this.musicList.length;
    }

    prev() {
        this.index = (this.index - 1 + this.musicList.length) % this.musicList.length;
    }
}