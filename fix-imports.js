const fs = require('fs');
const path = require('path');

function fixImportsInFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;
    
    // Remove version numbers from imports
    // Matches patterns like "@package-name@1.2.3" or "package-name@1.2.3"
    content = content.replace(
      /(from\s+["'])([^"'@]+)(@[\d.]+)(["'])/g,
      '$1$2$4'
    );
    
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed imports in: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dirPath) {
  let fixedCount = 0;
  
  const files = fs.readdirSync(dirPath, { withFileTypes: true });
  
  for (const file of files) {
    const fullPath = path.join(dirPath, file.name);
    
    if (file.isDirectory() && file.name !== 'node_modules') {
      fixedCount += processDirectory(fullPath);
    } else if (file.isFile() && (file.name.endsWith('.tsx') || file.name.endsWith('.ts'))) {
      if (fixImportsInFile(fullPath)) {
        fixedCount++;
      }
    }
  }
  
  return fixedCount;
}

// Process the src directory
const srcPath = path.join(__dirname, 'src');
console.log('Fixing imports with version numbers...');
const totalFixed = processDirectory(srcPath);
console.log(`\nFixed ${totalFixed} files total.`);