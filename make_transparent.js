const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const idlePath = path.join(__dirname, 'public', 'zumba_idle_v2.png');
const speakingPath = path.join(__dirname, 'public', 'zumba_speaking.png');

// The new source files from our gemini brain
const idleSource = 'C:\\Users\\Aditya\\.gemini\\antigravity\\brain\\b11c8b90-a4bb-45b9-bce1-92f126633537\\zumba_idle_transparent_1772717556100.png';
const speakingSource = 'C:\\Users\\Aditya\\.gemini\\antigravity\\brain\\b11c8b90-a4bb-45b9-bce1-92f126633537\\zumba_speaking_fun_transparent_1772717971900.png';
const bgSource = 'C:\\Users\\Aditya\\.gemini\\antigravity\\brain\\b11c8b90-a4bb-45b9-bce1-92f126633537\\8_bit_arcade_background_cool_1772717957612.png';

async function processImage(sourcePath, destPath) {
    try {
        console.log(`Processing ${sourcePath}...`);
        const image = await Jimp.read(sourcePath);

        // Scan every pixel
        image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
            const red = this.bitmap.data[idx + 0];
            const green = this.bitmap.data[idx + 1];
            const blue = this.bitmap.data[idx + 2];

            // If pixel is white or near-white (background), make it fully transparent (alpha 0)
            // Be aggressive to kill all artifacts (e.g., > 200)
            if (red > 200 && green > 200 && blue > 200) {
                this.bitmap.data[idx + 3] = 0; // Alpha channel
            }
        });

        await image.writeAsync(destPath);
        console.log(`Saved transparent image to ${destPath}`);
    } catch (err) {
        console.error(`Error processing ${sourcePath}:`, err);
    }
}

async function run() {
    // Copy the background as-is (doesn't need transparency)
    fs.copyFileSync(bgSource, path.join(__dirname, 'public', 'bg.png'));
    console.log('Copied new background.');

    // Process idle and speaking sprites to have pure alpha transparency
    await processImage(idleSource, idlePath);
    await processImage(speakingSource, speakingPath);

    console.log('All images processed successfully.');
}

run();
