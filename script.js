```javascript
// ==========================================
// AI PLANT DOCTOR - FIELD TO FRAME
// Frontend + Google Colab CNN API
// ==========================================

// Google Colab Backend URL
const API_BASE_URL = "https://handwork-trade-panama.ngrok-free.dev";

// ==========================================
// HTML ELEMENTS
// ==========================================

const leafInput = document.getElementById("leafInput");
const dropZone = document.getElementById("dropZone");
const browseButton = document.getElementById("browseButton");

const previewWrap = document.getElementById("previewWrap");
const imagePreview = document.getElementById("imagePreview");
const fileName = document.getElementById("fileName");

const changeButton = document.getElementById("changeButton");
const removeButton = document.getElementById("removeButton");
const analyseButton = document.getElementById("analyseButton");

const statusMessage = document.getElementById("statusMessage");
const emptyResult = document.getElementById("emptyResult");
const resultContent = document.getElementById("resultContent");

const resultEmoji = document.getElementById("resultEmoji");
const resultLabel = document.getElementById("resultLabel");
const resultDescription = document.getElementById("resultDescription");

const confidenceValue = document.getElementById("confidenceValue");
const confidenceBar = document.getElementById("confidenceBar");
const unhealthyValue = document.getElementById("unhealthyValue");

const analyseAnother = document.getElementById("analyseAnother");

let selectedFile = null;

// ==========================================
// STATUS MESSAGE
// ==========================================

function showStatus(message, type = "") {
    statusMessage.textContent = message;
    statusMessage.className = "status-message " + type;
}

// ==========================================
// IMAGE SELECTION
// ==========================================

browseButton.onclick = function(event) {
    event.preventDefault();
    leafInput.click();
};
dropZone.addEventListener("click", (event) => {
    if (event.target.closest("#browseButton")) return;
    leafInput.click();
});
dropZone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        leafInput.click();
    }
});

changeButton.addEventListener("click", () => {
    leafInput.click();
});

leafInput.addEventListener("change", () => {
    if (leafInput.files.length > 0) {
        handleImage(leafInput.files[0]);
    }
});

// ==========================================
// DRAG AND DROP
// ==========================================

dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropZone.classList.remove("drag-over");

    const file = event.dataTransfer.files[0];

    if (file) {
        handleImage(file);
    }
});

// ==========================================
// IMAGE PREVIEW AND VALIDATION
// ==========================================

function handleImage(file) {

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
        showStatus("Please upload a JPG, JPEG or PNG image.", "error");
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        showStatus("Image size must be less than 10 MB.", "error");
        return;
    }

    selectedFile = file;

    imagePreview.src = URL.createObjectURL(file);
    fileName.textContent = file.name;

    dropZone.hidden = true;
    previewWrap.hidden = false;

    analyseButton.disabled = false;

    showStatus("Image uploaded successfully.", "success");

    emptyResult.hidden = false;
    resultContent.hidden = true;
}

// ==========================================
// REMOVE IMAGE
// ==========================================

function resetImage() {

    selectedFile = null;

    leafInput.value = "";
    imagePreview.removeAttribute("src");

    previewWrap.hidden = true;
    dropZone.hidden = false;

    analyseButton.disabled = true;
    analyseButton.innerHTML = 'Analyse leaf <span>→</span>';

    showStatus("");

    emptyResult.hidden = false;
    resultContent.hidden = true;
}

removeButton.addEventListener("click", resetImage);

// ==========================================
// AI IMAGE ANALYSIS
// ==========================================

async function analyseLeaf() {

    if (!selectedFile) {
        showStatus("Please select a spinach leaf image first.", "error");
        return;
    }

    const formData = new FormData();

    // Must match the Flask API field name
    formData.append("image", selectedFile);

    analyseButton.disabled = true;
    analyseButton.textContent = "Analysing...";

    showStatus("Your image is being analysed by the AI model. Please wait...");

    try {

        const response = await fetch(API_BASE_URL + "/predict", {
            method: "POST",
            headers: {
                "ngrok-skip-browser-warning": "true"
            },
            body: formData
        });

        if (!response.ok) {
            throw new Error("Server returned status " + response.status);
        }

        const data = await response.json();

        console.log("CNN Prediction:", data);

        if (!data.prediction) {
            throw new Error(data.error || "Invalid prediction response.");
        }

        displayResult(data);

        showStatus("Analysis completed successfully!", "success");

    } catch (error) {

        console.error("AI Analysis Error:", error);

        showStatus(
            "Unable to connect to the AI service. Please check that Colab and ngrok are running.",
            "error"
        );

    } finally {

        analyseButton.disabled = false;
        analyseButton.innerHTML = 'Analyse leaf <span>→</span>';
    }
}

// ==========================================
// DISPLAY PREDICTION RESULT
// ==========================================

function displayResult(data) {

    const prediction = String(data.prediction).toUpperCase();

    const confidence = Number(data.confidence);
    const unhealthyProbability = Number(data.unhealthy_probability);

    if (
        !["HEALTHY", "UNHEALTHY"].includes(prediction) ||
        !Number.isFinite(confidence) ||
        !Number.isFinite(unhealthyProbability)
    ) {
        throw new Error("The AI returned an invalid result.");
    }

    emptyResult.hidden = true;
    resultContent.hidden = false;

    resultLabel.textContent = prediction;

    confidenceValue.textContent = confidence + "%";
    unhealthyValue.textContent = unhealthyProbability + "%";

    confidenceBar.style.width =
        Math.max(0, Math.min(100, confidence)) + "%";

    if (prediction === "HEALTHY") {

        resultEmoji.textContent = "🌱";

        resultDescription.textContent =
            "The model classified this spinach leaf as healthy.";

        resultLabel.style.color = "#34764d";

    } else {

        resultEmoji.textContent = "🍂";

        resultDescription.textContent =
            "The model classified this spinach leaf as unhealthy.";

        resultLabel.style.color = "#b56b35";
    }
}

// ==========================================
// ANALYSE ANOTHER IMAGE
// ==========================================

analyseAnother.addEventListener("click", () => {
    resetImage();

    document.getElementById("detect").scrollIntoView({
        behavior: "smooth"
    });
});

// ==========================================
// INITIALIZATION
// ==========================================
analyseButton.addEventListener("click", analyseLeaf);
console.log("AI Plant Doctor JavaScript Loaded!");
console.log("Connected API:", API_BASE_URL);                                            
``` 