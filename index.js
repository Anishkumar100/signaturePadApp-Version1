// Step 1: Select HTML Elements
const canvas = document.getElementById("canvas");  // The drawing area
const ctx = canvas.getContext("2d");  // To draw on the canvas

// Buttons and inputs for user controls
const decreaseBtn = document.getElementById("decrease");
const increaseBtn = document.getElementById("increase");
const colorPicker = document.getElementById("color");
const clearBtn = document.getElementById("clear");
const saveBtn = document.getElementById("saveBtn");
const sizeDisplay = document.getElementById("size");

// Step 2: Define Initial Drawing Settings
let isDrawing = false;  // Keeps track of whether the user is drawing
let lastX = 0, lastY = 0;  // Stores the last drawing position
let lineWidth = 10;  // Default brush size
let strokeColor = "#000000";  // Default color (black)

// Adjusts for high-resolution displays
const deviceRatio = window.devicePixelRatio || 1;

// Step 3: Setup the Canvas
function setupCanvas() {
    const rect = canvas.getBoundingClientRect();  // Get canvas size on screen

    // Set the visible size of the canvas
    canvas.style.width = `${rect.width * 1.2}px`;
    canvas.style.height = `${rect.height}px`;

    // Set the actual size (buffer size) for drawing
    canvas.width = Math.floor(rect.width * deviceRatio);
    canvas.height = Math.floor(rect.height * deviceRatio);

    // Adjust the drawing settings
    ctx.scale(deviceRatio, deviceRatio);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";  // Rounded brush edges
    ctx.lineJoin = "round"; // Smooth line joins
}

// Step 4: Get the Mouse or Touch Position
function getCoordinates(event) {
    const rect = canvas.getBoundingClientRect();
    
    let x = event.clientX || event.touches[0].clientX;  // Mouse or touch X position
    let y = event.clientY || event.touches[0].clientY;  // Mouse or touch Y position

    return {
        x: (x - rect.left) * (canvas.width / rect.width / deviceRatio),
        y: (y - rect.top) * (canvas.height / rect.height / deviceRatio)
    };
}

// Step 5: Start Drawing
function startDrawing(event) {
    isDrawing = true;
    const pos = getCoordinates(event);
    lastX = pos.x;
    lastY = pos.y;
    ctx.beginPath();
}

// Step 6: Draw on the Canvas
function draw(event) {
    if (!isDrawing) return;  // Only draw if the user is pressing/touching

    const pos = getCoordinates(event);
    const pressure = event.pressure || 1;  // Adjust for touch pressure

    ctx.lineWidth = lineWidth * pressure;
    ctx.strokeStyle = strokeColor;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);  // Start from the last point
    ctx.lineTo(pos.x, pos.y);  // Draw to the new position
    ctx.stroke();

    lastX = pos.x;
    lastY = pos.y;
}

// Step 7: Stop Drawing
function stopDrawing() {
    isDrawing = false;
}

// Step 8: Setup Controls (Buttons & Inputs)
function setupControls() {
    decreaseBtn.addEventListener("click", () => {
        lineWidth = Math.max(5, lineWidth - 5);  // Decrease size (min: 5)
        updateSize();
    });

    increaseBtn.addEventListener("click", () => {
        lineWidth = Math.min(50, lineWidth + 5);  // Increase size (max: 50)
        updateSize();
    });

    colorPicker.addEventListener("input", (e) => {
        strokeColor = e.target.value;  // Change brush color
    });

    clearBtn.addEventListener("click", () => {
        if (confirm("Clear canvas?")) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);  // Clears the canvas
        }
    });

    saveBtn.addEventListener("click", () => {
        const tempCanvas = document.createElement("canvas");
        const tempCtx = tempCanvas.getContext("2d");

        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        tempCtx.drawImage(canvas, 0, 0);  // Copy the drawing

        const link = document.createElement("a");
        link.download = "signature.png";
        link.href = tempCanvas.toDataURL();
        link.click();  // Save the image
    });
}

// Step 9: Update Brush Size Display
function updateSize() {
    sizeDisplay.textContent = lineWidth;
}

// Step 10: Add Event Listeners for Drawing
function setupEvents() {
    // Mouse events
    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseout", stopDrawing);

    // Touch events (for mobile)
    canvas.addEventListener("touchstart", (e) => {
        e.preventDefault();
        startDrawing(e.touches[0]);
    });

    canvas.addEventListener("touchmove", (e) => {
        e.preventDefault();
        draw(e.touches[0]);
    });

    canvas.addEventListener("touchend", stopDrawing);
}

// Step 11: Handle Screen Resizing
function handleResize() {
    setTimeout(() => {
        setupCanvas();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
    }, 100);
}

// Step 12: Initialize Everything
function init() {
    setupCanvas();
    setupEvents();
    setupControls();
    updateSize();
    colorPicker.value = strokeColor;

    window.addEventListener("resize", handleResize);
}

init();
