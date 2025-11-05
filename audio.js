// Declaring Audio Players
let keys_player;
let bass_player;
let drums_player;
let secret_1_player;
let secret_2_player;

let audioReady = false;

// Initializing Audio (On Click)
document.addEventListener("click", async function() {
    // Checking if Initialized
    if (audioReady) { return; }
    
    Tone.start(); 
    
    //Creating Audio Players
    keys_player = new Tone.Player("Assets/Audio/Keys.mp3").toDestination();
    bass_player = new Tone.Player("Assets/Audio/Bass.mp3").toDestination();
    drums_player = new Tone.Player("Assets/Audio/Drums.mp3").toDestination();
    secret_1_player = new Tone.Player("Assets/Audio/Secret-2.mp3").toDestination();
    secret_2_player = new Tone.Player("Assets/Audio/Secret-1.mp3").toDestination();
    
    keys_player.loop = true;
    bass_player.loop = true;
    drums_player.loop = true;
    secret_1_player.loop = true;
    secret_2_player.loop = true;

    keys_player.volume.value = -Infinity;
    bass_player.volume.value = -Infinity;
    drums_player.volume.value = -Infinity;
    secret_1_player.volume.value = -Infinity;
    secret_2_player.volume.value = -Infinity;

    await Tone.loaded();

    keys_player.start();
    bass_player.start();
    drums_player.start();
    secret_1_player.start();
    secret_2_player.start();
    
    audioReady = true; 
});

// Add touch support for initialization
document.addEventListener("touchstart", async function() {
    // Checking if Initialized
    if (audioReady) { return; }
    
    Tone.start(); 
    
    //Creating Audio Players
    keys_player = new Tone.Player("Assets/Audio/Keys.mp3").toDestination();
    bass_player = new Tone.Player("Assets/Audio/Bass.mp3").toDestination();
    drums_player = new Tone.Player("Assets/Audio/Drums.mp3").toDestination();
    secret_1_player = new Tone.Player("Assets/Audio/Secret-2.mp3").toDestination();
    secret_2_player = new Tone.Player("Assets/Audio/Secret-1.mp3").toDestination();
    
    keys_player.loop = true;
    bass_player.loop = true;
    drums_player.loop = true;
    secret_1_player.loop = true;
    secret_2_player.loop = true;

    keys_player.volume.value = -Infinity;
    bass_player.volume.value = -Infinity;
    drums_player.volume.value = -Infinity;
    secret_1_player.volume.value = -Infinity;
    secret_2_player.volume.value = -Infinity;

    await Tone.loaded();

    keys_player.start();
    bass_player.start();
    drums_player.start();
    secret_1_player.start();
    secret_2_player.start();
    
    audioReady = true; 
});

// Getting A-Frame Elements
let ball = document.getElementById("ball-player");
let prism = document.getElementById("prism-player");
let pillar = document.getElementById("pillar-player");
let bison = document.getElementById("bison-player");
let coati = document.getElementById("coati-player");

let ball_playing = false;
let prism_playing = false;
let pillar_playing = false;
let bison_playing = false;
let coati_playing = false; 

// Assigning Event Listeners:
// BALL:
ball.addEventListener("mouseenter", function() {
    if (audioReady) { keys_player.volume.value = 0; }
});

ball.addEventListener("touchstart", function() {
    if (audioReady) { keys_player.volume.value = 0; }
});

ball.addEventListener("mouseleave", function() {
    if (audioReady && !ball_playing) { keys_player.volume.value = -Infinity; }
});

ball.addEventListener("touchend", function() {
    if (audioReady && !ball_playing) { keys_player.volume.value = -Infinity; }
});

ball.addEventListener("click", function() {
    if (audioReady && !ball_playing) { 
        keys_player.volume.value = -6; 
        ball_playing = true; 
    } else { 
        ball_playing = false; 
    }
});

// PRISM:
prism.addEventListener("mouseenter", function() {
    if (audioReady) { bass_player.volume.value = 0; }
});

prism.addEventListener("touchstart", function() {
    if (audioReady) { bass_player.volume.value = 0; }
});

prism.addEventListener("mouseleave", function() {
    if (audioReady && !prism_playing) { bass_player.volume.value = -Infinity; }
});

prism.addEventListener("touchend", function() {
    if (audioReady && !prism_playing) { bass_player.volume.value = -Infinity; }
});

prism.addEventListener("click", function() {
    if (audioReady && !prism_playing) { 
        bass_player.volume.value = -6; 
        prism_playing = true; 
    } else { 
        prism_playing = false; 
    }
});

// PILLAR:
pillar.addEventListener("mouseenter", function() {
    if (audioReady) { drums_player.volume.value = -0; }
});

pillar.addEventListener("touchstart", function() {
    if (audioReady) { drums_player.volume.value = -0; }
});

pillar.addEventListener("mouseleave", function() {
    if (audioReady && !pillar_playing) { drums_player.volume.value = -Infinity; }
});

pillar.addEventListener("touchend", function() {
    if (audioReady && !pillar_playing) { drums_player.volume.value = -Infinity; }
});

pillar.addEventListener("click", function() {
    if (audioReady) {
        if (pillar_playing) {
            drums_player.volume.value = -Infinity;
            pillar_playing = false;
        } else {
            drums_player.volume.value = -6;
            pillar_playing = true;
        }
    }
});

// BISON: 
bison.addEventListener("mouseenter", function() {
    if (audioReady) { secret_1_player.volume.value = -0; }
});

bison.addEventListener("touchstart", function() {
    if (audioReady) { secret_1_player.volume.value = -0; }
});

bison.addEventListener("mouseleave", function() {
    if (audioReady && !bison_playing) { secret_1_player.volume.value = -Infinity; }
});

bison.addEventListener("touchend", function() {
    if (audioReady && !bison_playing) { secret_1_player.volume.value = -Infinity; }
});

bison.addEventListener("click", function() {
    if (audioReady) {
        if (bison_playing) {
            secret_1_player.volume.value = -Infinity;
            bison_playing = false;
        } else {
            secret_1_player.volume.value = -6;
            bison_playing = true;
        }
    }
});

// COATI: 
coati.addEventListener("mouseenter", function() {
    if (audioReady) { secret_2_player.volume.value = -0; }
});

coati.addEventListener("touchstart", function() {
    if (audioReady) { secret_2_player.volume.value = -0; }
});

coati.addEventListener("mouseleave", function() {
    if (audioReady && !coati_playing) { secret_2_player.volume.value = -Infinity; }
});

coati.addEventListener("touchend", function() {
    if (audioReady && !coati_playing) { secret_2_player.volume.value = -Infinity; }
});

coati.addEventListener("click", function() {
    if (audioReady) {
        if (coati_playing) {
            secret_2_player.volume.value = -Infinity;
            coati_playing = false;
        } else {
            secret_2_player.volume.value = -6;
            coati_playing = true;
        }
    }
});
