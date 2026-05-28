let song_pairs = {};
let currentAlbum = '';
let playpause = document.getElementById('playpause');
let playstring = `<div class = "outercircle">                              
                                                                        <?xml version="1.0" encoding="utf-8"?>
                                        <svg width="25px" viewBox="0 0 24 24" fill="none" id="playbtn"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M16.6582 9.28638C18.098 10.1862 18.8178 10.6361 19.0647 11.2122C19.2803 11.7152 19.2803 12.2847 19.0647 12.7878C18.8178 13.3638 18.098 13.8137 16.6582 14.7136L9.896 18.94C8.29805 19.9387 7.49907 20.4381 6.83973 20.385C6.26501 20.3388 5.73818 20.0469 5.3944 19.584C5 19.053 5 18.1108 5 16.2264V7.77357C5 5.88919 5 4.94701 5.3944 4.41598C5.73818 3.9531 6.26501 3.66111 6.83973 3.6149C7.49907 3.5619 8.29805 4.06126 9.896 5.05998L16.6582 9.28638Z"
                                                stroke="#1ee366" stroke-width="2" stroke-linejoin="round" />
                                        </svg>
                                        </div>`;
let pausestring = `<div class = "outercircle">                                      <?xml version="1.0" encoding="utf-8"?>
                                        <svg width="22px" viewBox="0 0 24 24" fill="none"
                                            xmlns="http://www.w3.org/2000/svg" id="pausebtn">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M5.948 1.25H6.052C6.95048 1.24997 7.6997 1.24995 8.29448 1.32991C8.92228 1.41432 9.48908 1.59999 9.94455 2.05546C10.4 2.51093 10.5857 3.07773 10.6701 3.70552C10.7501 4.30031 10.75 5.04953 10.75 5.94801V18.052C10.75 18.9505 10.7501 19.6997 10.6701 20.2945C10.5857 20.9223 10.4 21.4891 9.94455 21.9445C9.48908 22.4 8.92228 22.5857 8.29448 22.6701C7.6997 22.7501 6.95048 22.75 6.052 22.75H5.94801C5.04953 22.75 4.30031 22.7501 3.70552 22.6701C3.07773 22.5857 2.51093 22.4 2.05546 21.9445C1.59999 21.4891 1.41432 20.9223 1.32991 20.2945C1.24995 19.6997 1.24997 18.9505 1.25 18.052V5.948C1.24997 5.04952 1.24995 4.3003 1.32991 3.70552C1.41432 3.07773 1.59999 2.51093 2.05546 2.05546C2.51093 1.59999 3.07773 1.41432 3.70552 1.32991C4.3003 1.24995 5.04952 1.24997 5.948 1.25ZM3.90539 2.81654C3.44393 2.87858 3.24644 2.9858 3.11612 3.11612C2.9858 3.24644 2.87858 3.44393 2.81654 3.90539C2.7516 4.38843 2.75 5.03599 2.75 6V18C2.75 18.964 2.7516 19.6116 2.81654 20.0946C2.87858 20.5561 2.9858 20.7536 3.11612 20.8839C3.24644 21.0142 3.44393 21.1214 3.90539 21.1835C4.38843 21.2484 5.03599 21.25 6 21.25C6.96401 21.25 7.61157 21.2484 8.09461 21.1835C8.55607 21.1214 8.75357 21.0142 8.88389 20.8839C9.0142 20.7536 9.12143 20.5561 9.18347 20.0946C9.24841 19.6116 9.25 18.964 9.25 18V6C9.25 5.03599 9.24841 4.38843 9.18347 3.90539C9.12143 3.44393 9.0142 3.24644 8.88389 3.11612C8.75357 2.9858 8.55607 2.87858 8.09461 2.81654C7.61157 2.7516 6.96401 2.75 6 2.75C5.03599 2.75 4.38843 2.7516 3.90539 2.81654ZM17.948 1.25H18.052C18.9505 1.24997 19.6997 1.24995 20.2945 1.32991C20.9223 1.41432 21.4891 1.59999 21.9445 2.05546C22.4 2.51093 22.5857 3.07773 22.6701 3.70552C22.7501 4.30031 22.75 5.04953 22.75 5.94801V18.052C22.75 18.9505 22.7501 19.6997 22.6701 20.2945C22.5857 20.9223 22.4 21.4891 21.9445 21.9445C21.4891 22.4 20.9223 22.5857 20.2945 22.6701C19.6997 22.7501 18.9505 22.75 18.052 22.75H17.948C17.0495 22.75 16.3003 22.7501 15.7055 22.6701C15.0777 22.5857 14.5109 22.4 14.0555 21.9445C13.6 21.4891 13.4143 20.9223 13.3299 20.2945C13.2499 19.6997 13.25 18.9505 13.25 18.052V5.94801C13.25 5.04953 13.2499 4.30031 13.3299 3.70552C13.4143 3.07773 13.6 2.51093 14.0555 2.05546C14.5109 1.59999 15.0777 1.41432 15.7055 1.32991C16.3003 1.24995 17.0495 1.24997 17.948 1.25ZM15.9054 2.81654C15.4439 2.87858 15.2464 2.9858 15.1161 3.11612C14.9858 3.24644 14.8786 3.44393 14.8165 3.90539C14.7516 4.38843 14.75 5.03599 14.75 6V18C14.75 18.964 14.7516 19.6116 14.8165 20.0946C14.8786 20.5561 14.9858 20.7536 15.1161 20.8839C15.2464 21.0142 15.4439 21.1214 15.9054 21.1835C16.3884 21.2484 17.036 21.25 18 21.25C18.964 21.25 19.6116 21.2484 20.0946 21.1835C20.5561 21.1214 20.7536 21.0142 20.8839 20.8839C21.0142 20.7536 21.1214 20.5561 21.1835 20.0946C21.2484 19.6116 21.25 18.964 21.25 18V6C21.25 5.03599 21.2484 4.38843 21.1835 3.90539C21.1214 3.44393 21.0142 3.24644 20.8839 3.11612C20.7536 2.9858 20.5561 2.87858 20.0946 2.81654C19.6116 2.7516 18.964 2.75 18 2.75C17.036 2.75 16.3884 2.7516 15.9054 2.81654Z"
                                                fill="#1ee366" />
                                        </svg>`
async function getalbums() {
    let album_names = await fetch("http://127.0.0.1:3000/albums");
    let text = await album_names.text();
    let div = document.createElement("div");
    div.innerHTML = text;
    let names = div.getElementsByTagName("a");

    let nameslist = [];
    for (const name of names) {
        nameslist.push(name.innerText)
    }
    return nameslist;
}

async function loadalbums(array) {
    for (let i = 1; i < array.length; i++) {
        const element = array[i];
        let response = await fetch(`http://127.0.0.1:3000/albums/${element}info.json`)
        let data = await response.json();
        let title = data.title;
        let description = data.description;
        let imagesource = `http://127.0.0.1:3000/albums/${element}cover.jpg`;

        let box = document.createElement("div");
        box.setAttribute("class", "album-box");
        box.innerHTML = `<img src=${imagesource} alt="">
                        <div class="title">${title}</div>
                        <div class="author">${description}</div>
                        <div class="green-play-btn">
                            <img src="svgs/blackplay.svg" alt="" srcset="">
                        </div>`;
        let ab = document.getElementById("ab")
        ab.append(box);
        song_pairs[title] = element;
    }
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

let whitebox_name = document.getElementById('pbname');
let playingboxsname = document.getElementById('sname');
let playingboxstime = document.getElementById('stime');
let music = new Audio('');
function fillwhitebox(songname, albumname) {
    whitebox_name.innerText = songname;
    music.src = `http://127.0.0.1:3000/albums/${albumname}${songname}.mp3`;
    music.addEventListener('loadedmetadata', function () {
        document.getElementsByClassName('duration')[0].innerText = formatTime(music.duration);
        playingboxstime.innerText = `0:00 / ${formatTime(music.duration)}`
    });
    playingboxsname.innerText = songname;
    music.addEventListener('timeupdate', () => {
        playingboxstime.innerText = `${formatTime(music.currentTime)} / ${formatTime(music.duration)}`;
        document.getElementById('circle').style.left = ((music.currentTime) / (music.duration)) * 100 + "%";
    })
}
let songs = [];
async function loadsongs(albumname) {
    songs = [];
    let first = true;
    let lib = document.getElementById("lib");
    lib.innerHTML = "";
    let names = await fetch(`http://127.0.0.1:3000/albums/${albumname}`);
    let div = document.createElement("div");
    let text = await names.text();
    div.innerHTML = text;


    let anchors = div.getElementsByTagName("a");
    for (const a of anchors) {
        songs.push(a.innerText)
    }

    for (const song of songs) {
        let sname = song.slice(0, -4);
        if (song == '../' || song == 'info.json' || song == 'cover.jpg') {
            continue;
        }
        let songbox = document.createElement("div");
        songbox.setAttribute("class", "song");
        songbox.innerHTML =
            `<img src="svgs/music.svg" alt="" class="music">
             <div class="title">${sname}
             <img src="svgs/play.svg" alt="" class="play">`;

        lib.append(songbox);
        // addplay(songbox, song, albumname);
        if (first) {
            fillwhitebox(sname, albumname);
            first = false;
            playpause.innerHTML = playstring;
        }
        songbox.addEventListener('click', () => {
            fillwhitebox(sname, albumname);
            playpause.innerHTML = playstring;
            document.getElementById('circle').style.left = `0%`;
        })
    }
}
let songview = document.getElementById('song-view');
let defaultview = document.getElementById('default-view');

async function getsongdata(element) {
    let response = await fetch(`http://127.0.0.1:3000/albums/${element}info.json`)
    let data = await response.json();
    let title = data.title;
    let description = data.description;
    let count = 0;
    let names = await fetch(`http://127.0.0.1:3000/albums/${element}`);
    let div = document.createElement("div");
    let text = await names.text();
    div.innerHTML = text;
    let songs = [];
    let anchors = div.getElementsByTagName("a");
    for (const a of anchors) {
        songs.push(a.innerText)
    }

    for (const song of songs) {
        if (song == '../' || song == 'info.json' || song == 'cover.jpg') {
            continue;
        }
        else {
            count++;
        }
    }

    return [title, description, count];
}

async function loadpage(filename) {
    songview.style.display = 'block';
    defaultview.style.display = 'none';
    const colorThief = new ColorThief();
    const img = document.getElementById('gradiant-img');
    const back = document.getElementsByClassName('right-cont')[0];
    img.src = `albums/${filename}/cover.jpg`;
    img.onload = function () {
        const dominantColor = colorThief.getColor(img);
        back.style.background = `linear-gradient(to bottom, rgba(${dominantColor.join(',')}, 1) 30%, rgba(${dominantColor.join(',')}, 1) 30%, #121212 84%)`;
    }

    const [title, description, count] = await getsongdata(filename);
    document.getElementById('songsnumber').innerText = `${count} Songs`;
    document.getElementById('albumname').innerHTML = `<b>${title}</b>`;
    document.getElementById('description').innerText = description;
}
function exit() {
    songview.style.display = 'none';
    defaultview.style.display = 'block';
    let back = document.getElementsByClassName('right-cont')[0];
    back.style.background = '';
    back.style.background = `linear-gradient(to bottom, #222222,20%, #121212)`;
    document.getElementById('lib').innerHTML = `<h1>Click on any album to load songs</h1>`;
}

function playsong(albumname) {
    let songname = document.getElementById('sname').innerText;
    music.play();
    playpause.innerHTML = pausestring;
}
function stopsong() {
    playpause.innerHTML = playstring;
    music.pause();
}
async function main() {
    let albumsnames = await getalbums();
    await loadalbums(albumsnames);
    let albumbox = document.getElementsByClassName('album-box');
    for (const box of albumbox) {
        box.addEventListener('click', async function () {
            let boxname = box.getElementsByClassName('title')[0].innerText;
            for (const key in song_pairs) {
                if (key == boxname) {
                    calbum = song_pairs[key];
                    loadsongs(song_pairs[key]);
                    await loadpage(song_pairs[key]);
                    currentAlbum = song_pairs[key];
                }
            }
        })
    }
    playpause.addEventListener('click', () => {
        if (music.paused) {
            playsong(currentAlbum);
        } else {
            stopsong();
        }
    });
    document.getElementById('nextsong').addEventListener('click', () => {
        songs = songs.filter(song => song !== "cover.jpg" && song !== "info.json");
        for (let i = 0; i < songs.length - 1; i++) {
            if (songs[i] == document.getElementById('sname').innerText + '.mp3') {
                fillwhitebox(songs[i + 1].slice(0, -4), currentAlbum);
                playpause.innerHTML = playstring;
                document.getElementById('circle').style.left = `0%`;
                break;
            }
        }
    });

    document.getElementById('previoussong').addEventListener('click', () => {
        songs = songs.filter(song => song !== "cover.jpg" && song !== "info.json");
        for (let i = 1; i < songs.length; i++) {
            if (songs[i] == document.getElementById('sname').innerText + '.mp3') {
                fillwhitebox(songs[i - 1].slice(0, -4), currentAlbum);
                playpause.innerHTML = playstring;
                document.getElementById('circle').style.left = `0%`;
                break;
            }
        }
    });

    document.getElementById('seekbar').addEventListener('click', (e) => {
        document.getElementById('circle').style.left = (e.offsetX / e.target.getBoundingClientRect().width) * 100 + '%';
        music.currentTime = (music.duration * (e.offsetX / e.target.getBoundingClientRect().width) * 100) / 100;
    })
    let exitbtn = document.getElementById('exitbutton');
    exitbtn.addEventListener("click", (() => {
        exit();
    }))
    document.getElementsByClassName('home-svg-cont')[0].addEventListener('click', (()=>{
        exit();
    }))
    document.getElementById('range').addEventListener('change',(e)=>{
        music.volume = parseInt(e.target.value) / 100;
    })
}
main();
