function sendMessage() {
  const msg = document.getElementById("messageInput").value.trim();
  const log = document.getElementById("log");

  if (!msg) {
    alert("Please enter a message!");
    return;
  }

  log.textContent = "";
  animateTransmission(msg, log);
}

function animateTransmission(msg, log) {
  const tx = document.getElementById("transmitter");
  const ch = document.getElementById("channel");
  const rx = document.getElementById("receiver");

  tx.style.background = "#238636";
  log.textContent += `📡 Transmitting message: "${msg}"...\n`;

  const delay = Math.floor(Math.random() * 2000) + 1000; // random 1-3 sec delay
  const noiseChance = Math.random();
  const lossChance = Math.random();

  setTimeout(() => {
    tx.style.background = "#161b22";
    ch.style.background = "#8957e5";
    log.textContent += `🌐 Message entering channel... (delay: ${delay / 1000}s)\n`;
  }, 1000);

  setTimeout(() => {
    ch.style.background = "#161b22";

    // Simulate loss
    if (lossChance < 0.1) {
      log.textContent += "🚫 Message lost in transmission!\n";
      rx.style.background = "#da3633";
      setTimeout(() => (rx.style.background = "#161b22"), 1000);
      return;
    }

    // Simulate noise
    let received = msg;
    if (noiseChance < 0.3) {
      received = addNoise(msg);
      log.textContent += "⚡ Noise added during transmission!\n";
    }

    rx.style.background = "#da3633";
    log.textContent += `📥 Message received: "${received}"\n`;

    setTimeout(() => {
      rx.style.background = "#161b22";
      log.textContent += "✅ Transmission complete!\n";
    }, 1000);
  }, delay + 1000);
}

// helper: randomly corrupt 1–2 characters
function addNoise(str) {
  const chars = str.split("");
  const noiseCount = Math.floor(Math.random() * 2) + 1;
  for (let i = 0; i < noiseCount; i++) {
    const index = Math.floor(Math.random() * chars.length);
    chars[index] = String.fromCharCode(97 + Math.floor(Math.random() * 26)); // random lowercase
  }
  return chars.join("");
}
