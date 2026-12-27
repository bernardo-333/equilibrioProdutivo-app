import sharp from 'sharp';
import { existsSync, mkdirSync } from 'fs';

const outputDir = 'public/images';
if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });

// Converte logo.png para logo.webp (qualidade 85, preserva transparência)
await sharp('images/logo.png')
  .webp({ quality: 85 })
  .toFile(`${outputDir}/logo.webp`);

console.log('logo.webp salvo em public/images/');
