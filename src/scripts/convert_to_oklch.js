// biome-ignore lint/style/noCommonJs: standalone Node script
const fs = require('node:fs');
// biome-ignore lint/style/noCommonJs: standalone Node script
const path = require('node:path');

// Function to convert RGB to OKLCH
function rgbToOklch(r, g, b) {
  // First convert RGB to sRGB (0-1 range)
  const sr = r / 255;
  const sg = g / 255;
  const sb = b / 255;

  // Convert sRGB to linear RGB
  const linearR = sr <= 0.04045 ? sr / 12.92 : ((sr + 0.055) / 1.055) ** 2.4;
  const linearG = sg <= 0.04045 ? sg / 12.92 : ((sg + 0.055) / 1.055) ** 2.4;
  const linearB = sb <= 0.04045 ? sb / 12.92 : ((sb + 0.055) / 1.055) ** 2.4;

  // Convert linear RGB to CIE XYZ
  const x = linearR * 0.4124 + linearG * 0.3576 + linearB * 0.1805;
  const y = linearR * 0.2126 + linearG * 0.7152 + linearB * 0.0722;
  const z = linearR * 0.0193 + linearG * 0.1192 + linearB * 0.9505;

  // Convert XYZ to OKLab
  const l = 0.818933 * x + 0.361866 * y - 0.128859 * z;
  const a = 0.032984544 * x - 0.311871 * y + 0.634371 * z;
  const b_lab = 0.0482006 * x + 0.386275 * y + 0.565524 * z;

  // Convert OKLab to OKLCH
  const L = l;
  const C = Math.sqrt(a * a + b_lab * b_lab);
  const H = Math.atan2(b_lab, a) * (180 / Math.PI);
  const h = H < 0 ? H + 360 : H;

  return {
    L: Math.round(L * 100) / 100,
    C: Math.round(C * 100) / 100,
    H: Math.round(h * 100) / 100,
  };
}

// Function to format OKLCH as CSS string
function formatOklch(oklch) {
  return `${oklch.L} ${oklch.C} ${oklch.H}`;
}

// Read the tints.json file
const tintsPath = path.join(__dirname, '..', 'constants', 'data', 'tints.json');
const tintsData = JSON.parse(fs.readFileSync(tintsPath, 'utf8'));

// Process each color palette
Object.keys(tintsData).forEach((paletteName) => {
  const palette = tintsData[paletteName];

  Object.keys(palette).forEach((shadeName) => {
    const color = palette[shadeName];

    // Parse RGB values
    const rgbValues = color.rgb.split(' ').map(Number);
    const [r, g, b] = rgbValues;

    // Convert to OKLCH
    const oklch = rgbToOklch(r, g, b);

    // Add OKLCH format to the color object
    color.oklch = formatOklch(oklch);
  });
});

// Write the updated data back to the file
fs.writeFileSync(tintsPath, JSON.stringify(tintsData, null, 2));

console.log('Successfully added OKLCH format to all colors in tints.json');
