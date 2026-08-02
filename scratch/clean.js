const fs = require('fs');
const path = require('path');

function stripComments(content, filepath) {
  if (filepath.endsWith('Home.tsx')) {
    return content;
  }

  let result = '';
  let i = 0;
  let inString = null;
  let inBlockComment = false;
  let inLineComment = false;

  while (i < content.length) {
    const char = content[i];
    const nextChar = content[i + 1];

    if (inBlockComment) {
      if (char === '*' && nextChar === '/') {
        inBlockComment = false;
        i += 2;
      } else {
        i++;
      }
      continue;
    }

    if (inLineComment) {
      if (char === '\n' || char === '\r') {
        inLineComment = false;
        result += char;
        i++;
      } else {
        i++;
      }
      continue;
    }

    if (inString) {
      if (char === '\\') {
        result += char;
        if (nextChar) {
          result += nextChar;
          i += 2;
        } else {
          i++;
        }
      } else if (char === inString) {
        inString = null;
        result += char;
        i++;
      } else {
        result += char;
        i++;
      }
      continue;
    }

    if (char === '/' && nextChar === '*') {
      inBlockComment = true;
      i += 2;
      continue;
    }

    if (char === '/' && nextChar === '/') {
      inLineComment = true;
      i += 2;
      continue;
    }

    if (char === '"' || char === "'" || char === '`') {
      inString = char;
      result += char;
      i++;
      continue;
    }

    result += char;
    i++;
  }

  result = result.replace(/\{\s*\}/g, '');

  return result;
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
      const content = fs.readFileSync(filePath, 'utf8');
      const cleaned = stripComments(content, filePath);
      fs.writeFileSync(filePath, cleaned, 'utf8');
    }
  }
}

const srcPath = path.resolve(__dirname, '../src');
walkDir(srcPath);
console.log("Cleanup completed successfully!");
