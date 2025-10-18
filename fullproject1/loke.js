// Initialize the variables 
let songIndex = 0 ;
let audioElement = new Audio('../songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');

let songs = [
    { songName: "Salam-e-Ishq1", filePath: "../songs/1.mp3", coverPath: "../covers/1.jpg" },
    { songName: "Salam-e-Ishq2", filePath: "../songs/2.mp3", coverPath: "../covers/2.jpg" },
    { songName: "Salam-e-Ishq3", filePath: "../songs/3.mp3", coverPath: "../covers/3.jpg" },
    { songName: "Salam-e-Ishq4", filePath: "../songs/4.mp3", coverPath: "../covers/4.jpg" },
    { songName: "Salam-e-Ishq5", filePath: "../songs/5.mp3", coverPath: "../covers/5.jpg" },
    { songName: "Salam-e-Ishq6", filePath: "../songs/6.mp3", coverPath: "../covers/6.jpg" },
    { songName: "Salam-e-Ishq7", filePath: "../songs/7.mp3", coverPath: "../covers/7.jpg" },
    { songName: "Salam-e-Ishq8", filePath: "../songs/8.mp3", coverPath: "../covers/8.jpg" },
    { songName: "Salam-e-Ishq9", filePath: "../songs/9.mp3", coverPath: "../covers/9.jpg" },
    { songName: "Salam-e-Ishq10", filePath: "../songs/10.mp3", coverPath: "../covers/10.jpg" },
]

// audioElement.play()

// Handle play // pause click 
masterPlay.addEventListener('click' , ()=>{
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1 ;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0 ;
    }
})

// // listen to Events 
audioElement.addEventListener('timeupdate' , ()=>{
   console.log('timeupdate');
   // update seekbar
   progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
   console.log(progress);
   myProgressBar.value = progress ;
})

myProgressBar.addEventListener('input' , ()=>{
   audioElement.currentTime = (myProgressBar.value * audioElement.duration)/100 ;
})


/**time updata ==> event listener 
 * timeupdate timeupdate timeupdate
 * timeupdate timeupdate timeupdate
 * timeupdate timeupdate timeupdate
 * timeupdate timeupdata timeupdate
 * progress = (audioElement.currentTime / audioElement.duration)*100 
 * myprogressBar.value = progress 
 * myprogressBar.value = progress
 * timeupdate input 
 * 
*/
