import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');
const heroImagePath = join(rootDir, 'src', 'assets', 'hero-home-windows.jpg');
const publicDir = join(rootDir, 'public');

// Ensure public directory exists
if (!existsSync(publicDir)) {
  mkdirSync(publicDir, { recursive: true });
}

const outputPath = join(publicDir, 'og-image.jpg');

async function generateOGImage() {
  try {
    console.log('Generating Open Graph image...');
    
    // Create a 1200x630 Open Graph image
    // OG images should be 1200x630px for best results
    await sharp(heroImagePath)
      .resize(1200, 630, {
        fit: 'cover',
        position: 'center'
      })
      .jpeg({ quality: 90 })
      .toFile(outputPath);
    
    console.log('✓ Generated og-image.jpg (1200x630)');
    console.log('✓ Open Graph image ready for social media previews!');
  } catch (error) {
    console.error('Error generating Open Graph image:', error);
    process.exit(1);
  }
}

generateOGImage();

