const videos = [
    "Video/Plantprojectcopy.mp4",
    "Video/Banancopy.mp4",
    "Video/Javacopy.mp4"
];

let currentVideo = 0;

function nextVideo(){

    currentVideo++;

    if(currentVideo >= videos.length){
        currentVideo = 0;
    }

    let video = document.getElementById("projectVideo");

    video.src = videos[currentVideo];
    video.play();

    updateDots();

}

function previousVideo(){

    currentVideo--;

    if(currentVideo < 0){
        currentVideo = videos.length - 1;
    }

    document.getElementById("projectVideo").src = videos[currentVideo];
    updateDots();

}

function updateDots(){

    let dots = document.querySelectorAll(".dot");

    dots.forEach((dot, index)=>{

        if(index === currentVideo){
            dot.className = "dot w-2 h-2 rounded-full bg-white";
        }
        else{
            dot.className = "dot w-2 h-2 rounded-full bg-white/40";
        }

    });

}