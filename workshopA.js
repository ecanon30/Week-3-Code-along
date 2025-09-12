// shopping list
// audio context

// oscillator node
// gain node
// frequency control
// gain control
// hook up notes
// connect to destination
const adsrSwell = function () {
  mySuperSpeciaAudio.resume();
  let now = mySuperSpeciaAudio.currentTime; // returns the current time in seconds

  adsr.gain.setValueAtTime(0, now);
  adsr.gain.linearRampToValueAtTime(1, now + 1.5);
  adsr.gain.linearRampToValueAtTime(1, now + 3);
  //adsr.gain.value = Math.random();
};

// -------------------MAKEE THE NODES
const mySuperSpeciaAudio = new AudioContext();

// oscillator
const Oscillator = new OscillatorNode(mySuperSpeciaAudio);
// envelope gain
const adsr = new GainNode(mySuperSpeciaAudio);
adsr.gain.value = 0;
// master gain
const master = new GainNode(mySuperSpeciaAudio);
//------------------CONNECT THE NODES

Oscillator.connect(adsr);
adsr.connect(master);
master.connect(mySuperSpeciaAudio.destination);
//start osc

Oscillator.start();
adsrSwell();

//----------------FUNCTION DEFINITIONS--------

//_---------EVENT LISTENEERS
const theClickButton = document.querySelector("#swellButton");

theClickButton.addEventListener("click", adsrSwell);
