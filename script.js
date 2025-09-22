// Simulate sensor data
function simulateSensor() {
  const status = document.getElementById("sensor-status");
  const alerts = document.getElementById("alerts");

  let pestDetected = Math.random() > 0.5; // 50% chance

  if (pestDetected) {
    status.textContent = "⚠️ Pest detected in field sensors!";
    addAlert("Pest infestation detected. Apply treatment immediately!");
  } else {
    status.textContent = "✅ No pests detected. Crops are safe.";
  }
}

// Handle image preview
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");

imageInput.addEventListener("change", () => {
  preview.innerHTML = "";
  const file = imageInput.files[0];
  if (file) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    preview.appendChild(img);
  }
});

// Fake image analysis
function analyzeImage() {
  const result = document.getElementById("image-result");
  if (!imageInput.files.length) {
    result.textContent = "❌ Please upload an image first.";
    return;
  }

  let pestProbability = Math.floor(Math.random() * 100);

  if (pestProbability > 60) {
    result.textContent = `⚠️ Pest detected with ${pestProbability}% probability!`;
    addAlert(`Image analysis detected pest presence (${pestProbability}%).`);
  } else {
    result.textContent = `✅ No pests detected (${pestProbability}% safe).`;
  }
}

// Add alerts to the list
function addAlert(message) {
  const alerts = document.getElementById("alerts");
  const li = document.createElement("li");
  li.textContent = new Date().toLocaleTimeString() + " - " + message;
  alerts.prepend(li);
}
