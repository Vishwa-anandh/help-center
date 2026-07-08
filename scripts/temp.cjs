const fs = require('fs');
const path = require('path');

const srcDataPath = path.join(__dirname, 'src', 'data');
const articlesTsPath = path.join(srcDataPath, 'articles.ts');
const publicWorkflowsPath = path.join(__dirname, 'public', 'images', 'workflows');
const newFolderDir = 'd:\\New folder';

function generateShortTitle(actionText) {
    if (!actionText) return "Action";
    let text = actionText.replace(/^\*.*?\*\s*/g, '').trim(); 
    text = text.replace(/^[^\w]*/, '').trim(); 
    const words = text.split(/\s+/);
    
    const skipWords = [
        'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 
        'or', 'whether', 'of', 'and', 'to', 'in', 'on', 'at', 'from', 'for', 'with', 'by', 'as', 
        'here', 'you', 'your', 'we', 'our', 'they', 'their', 'it', 'its', 'this', 'that', 'these', 'those', 
        'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must', 
        'please', 'just', 'then', 'also'
    ];
    
    let titleWords = [];
    for (let i = 0; i < words.length && titleWords.length < 3; i++) {
        let w = words[i].replace(/[.,:;]+$/, '');
        if (!skipWords.includes(w.toLowerCase())) {
            titleWords.push(w);
        }
    }
    
    if (titleWords.length === 0) {
        titleWords = words.slice(0, 3).map(w => w.replace(/[.,:;]+$/, ''));
    }
    
    let title = titleWords.join(' ');
    
    if (titleWords.length === 1 && title.toLowerCase() === "click") title = "Click Button";
    if (titleWords.length === 1 && title.toLowerCase() === "select") title = "Make Selection";
    if (titleWords.length === 1 && title.toLowerCase() === "enter") title = "Enter Details";
    
    title = title.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    return title;
}

function parseMdFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  
  let title = '';
  let id = '';
  let categoryId = 'workflows';
  const steps = [];
  
  let currentStep = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('# ')) {
      title = line.substring(2).replace(/^\d+\)\.?\s*/, '').trim();
      id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      if (id.includes('firefighter')) categoryId = 'firefighter-access';
      else if (id.includes('sox') || id.includes('audit')) categoryId = 'sox-compliance';
      else if (id.includes('role') || id.includes('profile') || id.includes('new-sap-user')) categoryId = 'user-management';
      else if (id.includes('sap')) categoryId = 'sap-systems';
      else categoryId = 'workflows';
    } else if (line.match(/^Step\s+(\d+)\s*[:.]\s*(.*)/i)) {
      const match = line.match(/^Step\s+(\d+)\s*[:.]\s*(.*)/i);
      if (currentStep && (currentStep.action || currentStep.image)) steps.push(currentStep);
      let actionText = match[2].trim();
      currentStep = { title: `Step ${match[1]}`, action: actionText, image: [] };
    } else if (line.match(/^(\d+)\.\s*(.*)/)) {
      const match = line.match(/^(\d+)\.\s*(.*)/);
      if (currentStep && (currentStep.action || currentStep.image)) steps.push(currentStep);
      const stepNum = match[1];
      const actionText = match[2].trim();
      currentStep = { title: `Step ${stepNum}`, action: actionText, image: [] };
    } else if (line.startsWith('![')) {
      if (!currentStep) {
         currentStep = { title: "Action", action: '', image: [] };
      }
      
      const imgMatch = line.match(/\!\[.*?\]\((.*?)\)/);
      if (imgMatch) {
        let imgPath = imgMatch[1];
        if (imgPath.startsWith('./')) {
            imgPath = imgPath.substring(2);
        }
        
        const sourceImg = path.join(newFolderDir, imgPath);
        const destImg = path.join(publicWorkflowsPath, imgPath);
        
        if (fs.existsSync(sourceImg)) {
            fs.mkdirSync(path.dirname(destImg), { recursive: true });
            fs.copyFileSync(sourceImg, destImg);
            const finalImgPath = `/images/workflows/${imgPath.replace(/\\/g, '/')}`;
            
            if (Array.isArray(currentStep.image)) {
                currentStep.image.push(finalImgPath);
            } else if (currentStep.image) {
                currentStep.image = [currentStep.image, finalImgPath];
            } else {
                currentStep.image = [finalImgPath];
            }
        }
      }
    } else if (line !== '---' && line !== '') {
      if (!currentStep) {
        currentStep = { title: "Action", action: '', image: [] };
      }
      if (currentStep.action !== '') currentStep.action += ' ';
      currentStep.action += line;
    }
  }
  
  if (currentStep) steps.push(currentStep);
  
  steps.forEach(step => {
      if (/^step \d+$/i.test(step.title) || step.title === 'Action' || step.title === 'Continued') {
          if (step.action && step.action.trim().length > 0) {
              step.title = generateShortTitle(step.action);
          }
      }
  });
  
  if (!title) return null;

  // The raw content of the markdown file to fall back on if steps are not used/wanted
  const rawContent = content;
  
  // Special overrides
  let finalSteps = steps;
  if (title === 'Workflow Module Analysis & Guide') {
    finalSteps = [];
  }
  
  return {
    id,
    title,
    excerpt: `Learn how to ${title.toLowerCase()}.`,
    content: rawContent,
    categoryId,
    steps: finalSteps
  };
}

const mdFiles = fs.existsSync(newFolderDir) ? fs.readdirSync(newFolderDir).filter(f => f.endsWith('.md')) : [];
const parsedArticles = [];

for (const file of mdFiles) {
    const filePath = path.join(newFolderDir, file);
    try {
        const article = parseMdFile(filePath);
        if (article) {
            parsedArticles.push(article);
        }
    } catch (e) {
        console.error(`Error parsing ${file}: ${e}`);
    }
}

const createSapUserIndex = parsedArticles.findIndex(a => a.id.includes('new-sap-user'));
if (createSapUserIndex > 0) {
    const createSapUserArticle = parsedArticles.splice(createSapUserIndex, 1)[0];
    parsedArticles.unshift(createSapUserArticle);
}

const loginArticle = {
  id: "login",
  categoryId: "getting-started",
  title: "Sign in securely into the Matrix vault",
  excerpt: "This document outlines the step-by-step process for securely logging into the Matrix vault.",
  content: "This document outlines the step-by-step process for securely logging into the Matrix vault. 1. Enter Email Address. 2. Enter Password. 3. Submit Credentials. 4. Two-Factor Authentication (OTP).",
  steps: [
    {
      title: "Enter Email Address",
      action: "On the login page, enter your registered email address into the Email field. *(Note: Credentials in screenshots are securely blurred).* ",
      image: "/images/auth/login_01_email.png"
    },
    {
      title: "Enter Password",
      action: "Enter your secure password into the Password field.",
      image: "/images/auth/login_02_password.png"
    },
    {
      title: "Submit Credentials",
      action: "Click the **Sign In / Verify** button to submit your credentials to the system.",
      image: "/images/auth/login_03_submit.png"
    },
    {
      title: "Two-Factor Authentication (Otp)",
      action: "A 6-digit OTP code has been sent to your registered email. Check your inbox and enter the code into the verification field to complete the login process and access your dashboard."
    }
  ]
};

const finalArticles = [loginArticle, ...parsedArticles];

const tsContent = `export interface HelpArticle {
  id: string;
  categoryId: string;
  title: string;
  excerpt?: string;
  content: string;
  steps?: {
    title: string;
    action: string;
    image?: string | string[];
  }[];
  tags?: string[];
  isPopular?: boolean;
  readTime?: string;
}

export interface HelpCategory {
  id: string;
  title: string;
  description?: string;
}

export const helpCategories: HelpCategory[] = [
  { id: "getting-started", title: "Get started with the platform" },
  { id: "user-management", title: "User Management" },
  { id: "profile-management", title: "Profile Management" },
  { id: "role-management", title: "Role Management" },
  { id: "risk-simulation", title: "Risk & Simulation" },
  { id: "workflows", title: "Workflows & Approvals" },
  { id: "firefighter-access", title: "Firefighter Access" },
  { id: "audit-logs", title: "Audit & Logs" },
  { id: "sox-compliance", title: "SOX Compliance" },
  { id: "sap-systems", title: "SAP Systems" }
];

export const helpArticles: HelpArticle[] = ${JSON.stringify(finalArticles, null, 2)};
`;

const out = finalArticles.map(a => a.id + '\n' + (a.steps||[]).map(s => '  ' + s.title).join('\n')).join('\n'); fs.writeFileSync('titles_dump.txt', out); fs.writeFileSync(articlesTsPath, tsContent);
console.log("Successfully rebuilt articles.ts with fixed step parsing");
