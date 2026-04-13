const { createCanvas } = require('canvas');
const fs = require('fs');

// Simple script to generate placeholder icons
// Run: node generate-icons.js
// Or replace icons/icon-192.png and icons/icon-512.png with your own artwork

[192, 512].forEach(size => {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Background
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 0, size, size);
  
  // Circle
  ctx.fillStyle = '#4f46e5';
  ctx.beginPath();
  ctx.arc(size/2, size/2, size * 0.35, 0, Math.PI * 2);
  ctx.fill();
  
  // Heart / checkmark
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = size * 0.06;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(size * 0.32, size * 0.5);
  ctx.lineTo(size * 0.45, size * 0.63);
  ctx.lineTo(size * 0.68, size * 0.37);
  ctx.stroke();
  
  fs.writeFileSync(`icons/icon-${size}.png`, canvas.toBuffer('image/png'));
  console.log(`Generated icon-${size}.png`);
});
