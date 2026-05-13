const canvas = document.getElementById('simCanvas');
const ctx = canvas.getContext('2d');
const width = canvas.width;
const height = canvas.height;

// UI Elements
const feedSlider = document.getElementById('feedRate');
const killSlider = document.getElementById('killRate');
const feedValue = document.getElementById('feedValue');
const killValue = document.getElementById('killValue');
const resetBtn = document.getElementById('resetBtn');
const csvBtn = document.getElementById('csvBtn');
const dataCountSpan = document.getElementById('dataCount');

// Default Values (Mitosis-like structure)
let feed = 0.0367;
let kill = 0.0649;
const dA = 1.0;
const dB = 0.5;
const timeStep = 1.0;

// Data Recording Array
let recordedData = [];
let steps = 0;

// Arrays for grid
let grid = [];
let nextGrid = [];

function initGrid() {
    grid = [];
    nextGrid = [];
    for (let x = 0; x < width; x++) {
        grid[x] = [];
        nextGrid[x] = [];
        for (let y = 0; y < height; y++) {
            grid[x][y] = { a: 1, b: 0 };
            nextGrid[x][y] = { a: 1, b: 0 };
        }
    }

    // Drop chemical B in the center
    const size = 10;
    const startX = Math.floor(width / 2) - size;
    const startY = Math.floor(height / 2) - size;
    
    for (let x = startX; x < startX + size * 2; x++) {
        for (let y = startY; y < startY + size * 2; y++) {
            grid[x][y].b = 1;
        }
    }
    
    // Add some random noise
    for(let i=0; i<20; i++){
        let rx = Math.floor(Math.random() * width);
        let ry = Math.floor(Math.random() * height);
        grid[rx][ry].b = 1;
    }
    
    steps = 0;
    recordedData = [];
    recordedData.push(["Step", "Average A", "Average B", "Feed Rate", "Kill Rate"]);
    dataCountSpan.textContent = "0";
}

function laplace(x, y, chemical) {
    let sum = 0;
    sum += grid[x][y][chemical] * -1;
    sum += grid[x - 1][y][chemical] * 0.2;
    sum += grid[x + 1][y][chemical] * 0.2;
    sum += grid[x][y - 1][chemical] * 0.2;
    sum += grid[x][y + 1][chemical] * 0.2;
    sum += grid[x - 1][y - 1][chemical] * 0.05;
    sum += grid[x + 1][y - 1][chemical] * 0.05;
    sum += grid[x + 1][y + 1][chemical] * 0.05;
    sum += grid[x - 1][y + 1][chemical] * 0.05;
    return sum;
}

function updateSimulation() {
    // We run multiple iterations per visual frame to speed up the simulation
    for (let iter = 0; iter < 10; iter++) {
        for (let x = 1; x < width - 1; x++) {
            for (let y = 1; y < height - 1; y++) {
                let a = grid[x][y].a;
                let b = grid[x][y].b;

                let nextA = a + (dA * laplace(x, y, 'a') - a * b * b + feed * (1 - a)) * timeStep;
                let nextB = b + (dB * laplace(x, y, 'b') + a * b * b - (kill + feed) * b) * timeStep;

                nextGrid[x][y].a = Math.max(0, Math.min(1, nextA));
                nextGrid[x][y].b = Math.max(0, Math.min(1, nextB));
            }
        }

        // Swap grids
        let temp = grid;
        grid = nextGrid;
        nextGrid = temp;
        
        steps++;
        
        // Record data every 100 steps
        if (steps % 100 === 0) {
            recordData();
        }
    }
}

function draw() {
    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;

    for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
            const index = (x + y * width) * 4;
            let b = grid[x][y].b;
            
            // Renkleri haritala (Dark mode estetiği için yumuşak geçiş)
            // b değeri genellikle 0 ile 0.4 arasında değişir. Bu yüzden * 3 ile parlaklığı artırıyoruz.
            let intensity = Math.min(1, b * 3);
            
            // Arka plan rengi (Koyu gri/lacivert)
            let bgR = 13, bgG = 15, bgB = 18;
            // Reaksiyon rengi (Neon yeşil)
            let fgR = 16, fgG = 185, fgB = 129;
            
            data[index + 0] = Math.floor(bgR + (fgR - bgR) * intensity); // R
            data[index + 1] = Math.floor(bgG + (fgG - bgG) * intensity); // G
            data[index + 2] = Math.floor(bgB + (fgB - bgB) * intensity); // B
            data[index + 3] = 255; // Alpha
        }
    }

    ctx.putImageData(imageData, 0, 0);
}

function recordData() {
    let sumA = 0;
    let sumB = 0;
    let count = (width - 2) * (height - 2);
    
    for (let x = 1; x < width - 1; x++) {
        for (let y = 1; y < height - 1; y++) {
            sumA += grid[x][y].a;
            sumB += grid[x][y].b;
        }
    }
    
    let avgA = (sumA / count).toFixed(6);
    let avgB = (sumB / count).toFixed(6);
    
    recordedData.push([steps, avgA, avgB, feed, kill]);
    dataCountSpan.textContent = recordedData.length - 1; // Header minus
}

function downloadCSV() {
    let csvContent = "";
    recordedData.forEach(function(rowArray) {
        let row = rowArray.join(",");
        csvContent += row + "\r\n";
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "gray_scott_analiz_verisi.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function loop() {
    updateSimulation();
    draw();
    requestAnimationFrame(loop);
}

// Event Listeners
feedSlider.addEventListener('input', (e) => {
    feed = parseFloat(e.target.value);
    feedValue.textContent = feed.toFixed(4);
});

killSlider.addEventListener('input', (e) => {
    kill = parseFloat(e.target.value);
    killValue.textContent = kill.toFixed(4);
});

resetBtn.addEventListener('click', initGrid);
csvBtn.addEventListener('click', downloadCSV);

// Start
initGrid();
loop();
