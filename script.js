const cake = document.querySelector('.cake');
const buttonContainer = document.querySelector('.button-container');
const proceedBtn = document.getElementById('proceedBtn');
const letterModal = document.getElementById('letterModal');
const closeBtn = document.getElementById('closeBtn');
const bgMusic = document.getElementById('bgMusic');

let candleCount = 0;
let allCandlesOut = false;
let audioContext;
let analyser;
let microphone;
let isListening = false;
let musicStarted = false;

// Add candle on cake click
cake.addEventListener('click', function(e) {
  // Start music on first click
  if (!musicStarted) {
    bgMusic.play().catch(err => console.log('Music autoplay blocked:', err));
    musicStarted = true;
  }

  const rect = cake.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  const candle = document.createElement('div');
  candle.className = 'candle';
  candle.style.left = x + 'px';
  candle.style.top = y + 'px';
  
  const flame = document.createElement('div');
  flame.className = 'flame';
  candle.appendChild(flame);
  
  cake.appendChild(candle);
  candleCount++;
  
  // Start listening for blow after first candle
  if (candleCount === 1 && !isListening) {
    startMicrophoneListening();
  }
});

// Microphone listening
function startMicrophoneListening() {
  navigator.mediaDevices.getUserMedia({ audio: true })
    .then(function(stream) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
      analyser = audioContext.createAnalyser();
      microphone = audioContext.createMediaStreamSource(stream);
      analyser.fftSize = 256;
      microphone.connect(analyser);
      isListening = true;
      detectBlow();
    })
    .catch(function(err) {
      console.log('Microphone access denied:', err);
      alert('Please allow microphone access to blow out the candles!');
    });
}

function detectBlow() {
  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  
  function check() {
    if (!isListening) return;
    
    analyser.getByteFrequencyData(dataArray);
    const average = dataArray.reduce((a, b) => a + b) / bufferLength;
    
    if (average > 30 && candleCount > 0) {
      blowOutCandles();
    } else {
      requestAnimationFrame(check);
    }
  }
  
  check();
}

function blowOutCandles() {
  const candles = document.querySelectorAll('.candle');
  candles.forEach(candle => {
    candle.classList.add('out');
  });
  
  isListening = false;
  
  // Trigger confetti
  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ff1493', '#ffc0cb']
    });
    
    // Additional confetti bursts
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 250);
    
    // Show proceed button
    buttonContainer.classList.add('show');
  }, 500);
}

// Show letter modal
proceedBtn.addEventListener('click', function() {
  letterModal.classList.add('show');
});

closeBtn.addEventListener('click', function() {
  letterModal.classList.remove('show');
});

// Close modal when clicking outside
letterModal.addEventListener('click', function(e) {
  if (e.target === letterModal) {
    letterModal.classList.remove('show');
  }
});