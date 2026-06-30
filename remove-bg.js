const { removeBackground } = require('@imgly/background-removal-node');
const fs = require('fs');
const path = require('path');

async function processImage() {
  try {
    console.log("Starting background removal...");
    const inputPath = path.join(__dirname, 'public', 'images', 'profile.png');
    const outputPath = path.join(__dirname, 'public', 'images', 'profile_cutout.png');
    
    console.log("Loading image from", inputPath);
    // Perform background removal
    const blob = await removeBackground(inputPath);
    
    // Convert Blob to Buffer and save
    const buffer = Buffer.from(await blob.arrayBuffer());
    fs.writeFileSync(outputPath, buffer);
    console.log("Background removal complete! Saved to", outputPath);
  } catch (error) {
    console.error("Failed to remove background:", error);
    process.exit(1);
  }
}

processImage();
