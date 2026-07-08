const fs = require('fs');
const path = require('path');

const srcDataPath = path.join(__dirname, 'src', 'data');
const articlesTsPath = path.join(srcDataPath, 'articles.ts');
const publicWorkflowsPath = path.join(__dirname, 'public', 'images', 'workflows');
const newFolderDir = 'd:\\New folder';

let articlesContent = fs.readFileSync(articlesTsPath, 'utf8');

// Parse MD file
function parseMdFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  let title = '';
  let id = '';
  let categoryId = 'workflows'; // Default
  const steps = [];
  
  let currentStep = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('# ')) {
      title = line.substring(2).replace(/^\d+\)\.?\s*/, '').trim();
      id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      // Assign category based on keywords
      if (id.includes('firefighter')) categoryId = 'firefighter-access';
      else if (id.includes('sox') || id.includes('audit')) categoryId = 'sox-compliance';
      else if (id.includes('role') || id.includes('profile')) categoryId = 'user-management';
      else if (id.includes('sap')) categoryId = 'sap-systems';
      else categoryId = 'workflows'; // default
    } else if (line.startsWith('Step ')) {
      const stepMatch = line.match(/^Step \d+:\s*(.*)/);
      if (stepMatch) {
        if (currentStep) steps.push(currentStep);
        currentStep = { title: stepMatch[1], action: '', image: '' };
      }
    } else if (line.startsWith('![') && currentStep) {
      const imgMatch = line.match(/\!\[.*?\]\((.*?)\)/);
      if (imgMatch) {
        let imgPath = imgMatch[1];
        if (imgPath.startsWith('./')) {
            imgPath = imgPath.substring(2);
        }
        
        // Copy the image!
        const sourceImg = path.join(newFolderDir, imgPath);
        const destImg = path.join(publicWorkflowsPath, imgPath);
        
        if (fs.existsSync(sourceImg)) {
            fs.mkdirSync(path.dirname(destImg), { recursive: true });
            fs.copyFileSync(sourceImg, destImg);
            currentStep.image = `/images/workflows/${imgPath.replace(/\\/g, '/')}`;
        }
      }
    } else if (line !== '---' && line !== '') {
      if (currentStep) {
        if (currentStep.action !== '') currentStep.action += '\n';
        currentStep.action += line;
      }
    }
  }
  
  if (currentStep) steps.push(currentStep);
  
  if (!title) return null;
  
  return {
    id,
    title,
    excerpt: `Learn how to ${title.toLowerCase()}.`,
    categoryId,
    steps
  };
}

const mdFiles = fs.readdirSync(newFolderDir).filter(f => f.endsWith('.md'));
const parsedArticles = [];

for (const file of mdFiles) {
    const filePath = path.join(newFolderDir, file);
    try {
        const article = parseMdFile(filePath);
        if (article) {
            parsedArticles.push(article);
            console.log(`Parsed ${article.title}`);
        }
    } catch (e) {
        console.error(`Error parsing ${file}: ${e}`);
    }
}

const startIndex = articlesContent.indexOf('export const helpArticles: HelpArticle[] = [');
if (startIndex !== -1) {
    const arrStart = articlesContent.indexOf('[', startIndex);
    const arrEnd = articlesContent.lastIndexOf('];');
    
    if (arrStart !== -1 && arrEnd !== -1) {
        const arrayStr = articlesContent.substring(arrStart, arrEnd + 1);
        let existingArticles = [];
        try {
            const evaluate = new Function(`return ${arrayStr}`);
            existingArticles = evaluate();
        } catch (e) {
            console.error("Failed to eval helpArticles:", e);
            process.exit(1);
        }
        
        // Merge new articles
        for (const newArt of parsedArticles) {
            // Find existing by similar ID
            const existingIdx = existingArticles.findIndex(a => 
                a.id === newArt.id || 
                a.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === newArt.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
            );
            
            if (existingIdx !== -1) {
                // Keep the old categoryId if it makes sense, but we updated it
                existingArticles[existingIdx] = { ...existingArticles[existingIdx], ...newArt, content: existingArticles[existingIdx].content || newArt.excerpt };
            } else {
                newArt.content = newArt.excerpt;
                existingArticles.push(newArt);
            }
        }
        
        const newArrayStr = JSON.stringify(existingArticles, null, 2);
        articlesContent = articlesContent.substring(0, arrStart) + newArrayStr + articlesContent.substring(arrEnd + 1);
        
        fs.writeFileSync(articlesTsPath, articlesContent);
        console.log("Updated articles.ts successfully!");
    } else {
        console.error("Could not find array start/end");
    }
} else {
    console.error("Could not find export const helpArticles");
}
