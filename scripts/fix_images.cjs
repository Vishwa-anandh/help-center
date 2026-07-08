const fs = require('fs');
const path = require('path');

const articlesPath = path.join(__dirname, 'src', 'data', 'articles.ts');
let content = fs.readFileSync(articlesPath, 'utf8');

// match all image: "/images/workflows/..."
const regex = /"image":\s*"(.*?)"/g;
let match;
let missing = 0;
let fixed = 0;

const publicDir = path.join(__dirname, 'public');

// build a map of all files in public/images/workflows
const workflowsDir = path.join(publicDir, 'images', 'workflows');
const allImages = [];

function scanDir(dir) {
  if (!fs.existsSync(dir)) return;
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    if (fs.statSync(fullPath).isDirectory()) {
      scanDir(fullPath);
    } else {
      // keep relative to public
      allImages.push(fullPath.replace(publicDir, '').replace(/\\/g, '/'));
    }
  }
}
scanDir(workflowsDir);

const newContent = content.replace(regex, (fullMatch, imgPath) => {
  const localPath = path.join(publicDir, imgPath);
  if (fs.existsSync(localPath)) {
    return fullMatch; // it exists
  }
  
  missing++;
  
  // try to find it in our allImages array
  const parts = imgPath.split('/');
  const filename = parts.pop();
  let folderName = parts.pop();
  
  // remove leading digits like "23_"
  const folderNameNoDigits = folderName.replace(/^\d+_/, '');
  
  // Look for any image that matches the folder name (with or without digits) and the filename
  const bestMatch = allImages.find(p => p.includes(folderNameNoDigits) && p.endsWith(filename));
  
  if (bestMatch) {
    fixed++;
    return `"image": "${bestMatch}"`;
  }
  
  // if still not found, try to just match the folder name case-insensitively
  const folderNameLower = folderNameNoDigits.toLowerCase();
  const caseMatch = allImages.find(p => p.toLowerCase().includes(folderNameLower) && p.toLowerCase().endsWith(filename.toLowerCase()));
  if (caseMatch) {
    fixed++;
    return `"image": "${caseMatch}"`;
  }
  
  console.log('Could not fix:', imgPath);
  return fullMatch;
});

fs.writeFileSync(articlesPath, newContent);
console.log(`Missing images: ${missing}, Fixed: ${fixed}`);
