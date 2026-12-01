import { db, configured } from "./firebase.js";
import { collection, getDocs, query, where, orderBy, limit, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
export const categories = [
 ["AI Writing","✍️","Writing, editing and content creation"],
 ["AI Image","🎨","Image generation and visual design"],
 ["AI Video","🎬","Video creation and editing"],
 ["AI Coding","💻","Developer tools and code assistants"],
 ["AI Chat","💬","Chatbots and research assistants"],
 ["AI Audio","🎧","Voice, speech and audio tools"],
 ["Productivity","⚡","Workflows and everyday productivity"],
 ["Education","📚","Learning, tutoring and study tools"]
];
export const seedTools = [
 {id:"chatgpt",name:"ChatGPT",category:"AI Chat",description:"An AI assistant for writing, brainstorming, learning and problem-solving.",websiteUrl:"https://chatgpt.com",pricing:"Freemium",featured:true},
 {id:"gemini",name:"Gemini",category:"AI Chat",description:"Google's AI assistant for research, writing and multimodal tasks.",websiteUrl:"https://gemini.google.com",pricing:"Freemium",featured:true},
 {id:"claude",name:"Claude",category:"AI Chat",description:"An AI assistant for analysis, writing and working with documents.",websiteUrl:"https://claude.ai",pricing:"Freemium",featured:true},
 {id:"perplexity",name:"Perplexity",category:"AI Chat",description:"An answer engine for web research with cited sources.",websiteUrl:"https://www.perplexity.ai",pricing:"Freemium",featured:true},
 {id:"midjourney",name:"Midjourney",category:"AI Image",description:"An AI image generation platform.",websiteUrl:"https://www.midjourney.com",pricing:"Paid",featured:true},
 {id:"adobe-firefly",name:"Adobe Firefly",category:"AI Image",description:"Generative AI tools for creative workflows.",websiteUrl:"https://firefly.adobe.com",pricing:"Freemium",featured:true},
 {id:"canva-magic",name:"Canva Magic Studio",category:"AI Image",description:"AI-assisted design and content tools within Canva.",websiteUrl:"https://www.canva.com/magic/",pricing:"Freemium",featured:false},
 {id:"ideogram",name:"Ideogram",category:"AI Image",description:"AI image creation with a focus on design and typography.",websiteUrl:"https://ideogram.ai",pricing:"Freemium",featured:false},
 {id:"runway",name:"Runway",category:"AI Video",description:"AI-powered video creation and editing tools.",websiteUrl:"https://runwayml.com",pricing:"Freemium",featured:true},
 {id:"pika",name:"Pika",category:"AI Video",description:"AI tools for creating and transforming video.",websiteUrl:"https://pika.art",pricing:"Freemium",featured:false},
 {id:"sora",name:"Sora",category:"AI Video",description:"OpenAI's video generation experience.",websiteUrl:"https://sora.com",pricing:"Paid",featured:false},
 {id:"github-copilot",name:"GitHub Copilot",category:"AI Coding",description:"AI coding assistance integrated into developer workflows.",websiteUrl:"https://github.com/features/copilot",pricing:"Paid",featured:true},
 {id:"cursor",name:"Cursor",category:"AI Coding",description:"An AI-powered code editor for software development.",websiteUrl:"https://www.cursor.com",pricing:"Freemium",featured:true},
 {id:"replit",name:"Replit",category:"AI Coding",description:"An online coding environment with AI-assisted development.",websiteUrl:"https://replit.com",pricing:"Freemium",featured:false},
 {id:"grammarly",name:"Grammarly",category:"AI Writing",description:"Writing assistance for clarity, correctness and tone.",websiteUrl:"https://www.grammarly.com",pricing:"Freemium",featured:true},
 {id:"jasper",name:"Jasper",category:"AI Writing",description:"AI-assisted marketing and business content creation.",websiteUrl:"https://www.jasper.ai",pricing:"Paid",featured:false},
 {id:"elevenlabs",name:"ElevenLabs",category:"AI Audio",description:"AI voice generation and audio tools.",websiteUrl:"https://elevenlabs.io",pricing:"Freemium",featured:true},
 {id:"suno",name:"Suno",category:"AI Audio",description:"AI music creation platform.",websiteUrl:"https://suno.com",pricing:"Freemium",featured:false},
 {id:"notion-ai",name:"Notion AI",category:"Productivity",description:"AI assistance integrated into the Notion workspace.",websiteUrl:"https://www.notion.so/product/ai",pricing:"Paid",featured:true},
 {id:"zapier",name:"Zapier",category:"Productivity",description:"Workflow automation with AI-assisted features.",websiteUrl:"https://zapier.com",pricing:"Freemium",featured:false},
 {id:"khanmigo",name:"Khanmigo",category:"Education",description:"AI-powered learning assistant from Khan Academy.",websiteUrl:"https://www.khanacademy.org/khan-labs",pricing:"Freemium",featured:false},
 {id:"quizlet",name:"Quizlet",category:"Education",description:"Study tools and AI-assisted learning features.",websiteUrl:"https://quizlet.com",pricing:"Freemium",featured:false}
];
export const seedPrompts = [
 {id:"p1",title:"Explain a complex topic",category:"Learning",tier:"free",text:"Explain [topic] in simple language. Start with the core idea, give a practical example, then list common misunderstandings."},
 {id:"p2",title:"Plan a focused study session",category:"Education",tier:"free",text:"Create a realistic 45-minute study plan for [subject]. Include short focus blocks, a recap and a quick self-test."},
 {id:"p3",title:"Improve a draft",category:"Writing",tier:"free",text:"Review this draft for clarity, structure and tone. Suggest improvements while preserving my meaning and voice: [paste draft]."},
 {id:"p4",title:"Debug code thoughtfully",category:"Coding",tier:"free",text:"Help me understand this code issue. Explain the likely cause, show a minimal fix and suggest a test: [paste code and error]."},
 {id:"p5",title:"Creative image brief",category:"Design",tier:"free",text:"Create a detailed visual brief for [subject], including composition, lighting, palette, mood and intended audience."}
];
export async function getTools(){
 if(!configured) return seedTools;
 try { const snap=await getDocs(query(collection(db,"tools"),where("status","==","published"))); return snap.docs.map(d=>({id:d.id,...d.data()})); }
 catch(e){ console.warn("Firestore unavailable; showing starter directory.",e); return seedTools; }
}
export async function getPrompts(){
 if(!configured) return seedPrompts;
 try { const snap=await getDocs(query(collection(db,"prompts"),where("status","==","published"))); return snap.docs.map(d=>({id:d.id,...d.data()})); }
 catch(e){ console.warn(e); return seedPrompts; }
}
export function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
export function toolCard(t){return `<article class="tool-card"><div class="tool-meta"><span class="pill">${escapeHTML(t.category||"AI Tool")}</span><span class="pill cyan">${escapeHTML(t.pricing||"Check website")}</span></div><h3>${escapeHTML(t.name)}</h3><p>${escapeHTML(t.description||"Explore this AI tool on its official website.")}</p><div class="card-actions"><a class="text-link" href="tool-details.html?id=${encodeURIComponent(t.id)}">View details ↗</a><button class="icon-btn favorite-btn" data-id="${escapeHTML(t.id)}" aria-label="Save favorite">♡ Save</button></div></article>`;}
