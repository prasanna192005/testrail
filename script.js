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

  const delay = Math.floor(Math.random() * 2000) + 1000;
  const noiseChance = Math.random();
  const lossChance = Math.random();

  setTimeout(() => {
    tx.style.background = "#161b22";
    ch.style.background = "#8957e5";
    log.textContent += `🌐 Message entering channel... (delay: ${delay / 1000}s)\n`;
  }, 1000);

  setTimeout(async () => {
    ch.style.background = "#161b22";

    if (lossChance < 0.1) {
      rx.style.background = "#da3633";
      log.textContent += "🚫 Message lost in transmission!\n";
      await logFailure("Message lost in transmission!");
      setTimeout(() => (rx.style.background = "#161b22"), 1000);
      return;
    }

    let received = msg;
    if (noiseChance < 0.3) {
      received = addNoise(msg);
      rx.style.background = "#da3633";
      log.textContent += `⚡ Noise added: "${received}"\n`;
      await logFailure(`Noise detected in message. Expected: "${msg}" Received: "${received}"`);
    } else {
      rx.style.background = "#238636";
      log.textContent += `✅ Message received successfully: "${msg}"\n`;
      await logSuccess("Message successfully received.");
    }

    setTimeout(() => {
      rx.style.background = "#161b22";
      log.textContent += "✅ Transmission complete!\n";
    }, 1000);
  }, delay + 1000);
}

function addNoise(str) {
  const chars = str.split("");
  const noiseCount = Math.floor(Math.random() * 2) + 1;
  for (let i = 0; i < noiseCount; i++) {
    const index = Math.floor(Math.random() * chars.length);
    chars[index] = String.fromCharCode(97 + Math.floor(Math.random() * 26));
  }
  return chars.join("");
}

async function logSuccess(comment) {
  await fetch("/api/logToTestRail", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "pass", comment }),
  });
}

async function logFailure(comment) {
  await fetch("/api/logToTestRail", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "fail", comment }),
  });
  await fetch("/api/createJiraIssue", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      summary: "Signal Transmission Error",
      description: comment,
    }),
  });
}
