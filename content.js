/* ===== Edit your content here ===== */
const PROFILES=[
 {name:"LeetCode",user:"Mahak_IITR",url:"https://leetcode.com/u/Mahak_IITR/",note:"260+ problems solved"},
 {name:"GeeksforGeeks",user:"mahakchhnds5",url:"https://www.geeksforgeeks.org/profile/mahakchhnds5?tab=activity",note:"160+ problems · 600+ points"}
];
const PROJECTS=[
 {title:"AutoJudge",sub:"Programming problem difficulty predictor",feat:true,tracks:["ds"],cats:["ML","Data"],
  desc:"Predicts how hard a coding problem is from its statement alone, and serves predictions through a web interface.",
  metrics:[["71.78%","accuracy"],["0.9952","MAE"],["0.5630","R²"],["4,112","problems"]],
  tech:["Python","Scikit-Learn","XGBoost","LightGBM","TF-IDF","Pandas","NumPy","Flask"],
  pts:["Built an end-to-end ML pipeline to predict programming problem difficulty from problem statements.","Engineered TF-IDF text features along with 80 handcrafted features to capture problem complexity.","Trained a Random Forest, XGBoost and LightGBM ensemble on 4,112 problems.","Served predictions through a Flask web interface."],
  gh:"https://github.com/MahakChhabra/AutoJudge",demo:"https://drive.google.com/file/d/1fJchppNd-rhxR70jkUU4HQUY8vPzlMZO/view?usp=sharing"},
 {title:"Reading and Watch-List Dashboard",sub:"Track what you read and watch",feat:false,tracks:["sde","ds"],cats:["Web","Backend","LLM"],
  desc:"A Chrome extension and Node.js backend that track watched videos and read articles, with a local LLM that turns them into learning lists.",
  tech:["Node.js","Express","MongoDB","Chrome Extension (MV3)","Local LLM","HTML/CSS/JS"],
  pts:["Integrated a local LLM to summarize saved articles and videos into personalized learning lists.","Built a Manifest V3 Chrome Extension and Node.js backend to track watched videos and read articles.","Designed REST APIs and MongoDB schemas for friend search, follow/unfollow and activity feeds."],
  gh:"https://github.com/LG-26/Project-Verse-View"},
 {title:"E-Commerce Product Management Dashboard",sub:"ProdDeck",feat:false,tracks:["sde"],cats:["Web","Backend","Data"],
  desc:"A server-rendered admin dashboard to manage products, with charts for stock and sales trends.",
  tech:["Next.js (SSR)","TypeScript","MongoDB","Mongoose","Zod","Cloudinary","Tailwind CSS","Recharts"],
  pts:["Built an SSR admin dashboard in Next.js and TypeScript with full CRUD operations for products.","Added Recharts visualizations for stock analysis and sales trends.","Validated inputs with Zod, stored data in MongoDB via Mongoose, and uploaded images to Cloudinary."],
  gh:"https://github.com/MahakChhabra/ProdDeck",demo:"https://drive.google.com/file/d/1MYjLNioSZAqsA_nNFdL4Wh4KNLqBvch_/view?usp=sharing"}
];
const SKILLS=[
 ["Languages",[["Python","b"],["C++","b"],["JavaScript","b"],["TypeScript","b"]]],
 ["Web and backend",[["React","sde"],["Next.js","sde"],["HTML","sde"],["CSS","sde"],["Tailwind CSS","sde"],["Node.js","sde"],["Express.js","sde"],["REST APIs","b"],["Flask","b"]]],
 ["Machine learning",[["Scikit-Learn","ds"],["XGBoost","ds"],["LightGBM","ds"],["Random Forest","ds"],["Ensemble methods","ds"],["TF-IDF","ds"],["Feature engineering","ds"],["Local LLM integration","ds"],["Text summarization","ds"]]],
 ["Data analysis",[["Pandas","ds"],["NumPy","ds"],["Matplotlib","ds"],["Recharts","b"],["Exploratory data analysis","ds"],["Data visualization","ds"]]],
 ["Databases and tools",[["MongoDB","sde"],["Mongoose","sde"],["Git/GitHub","b"],["Postman","b"],["Cloudinary","sde"],["VS Code","b"]]],
 ["CS fundamentals",[["Data structures and algorithms","b"],["OOP","b"],["Operating systems","b"]]]
];
const LINES={all:"Software engineer and data scientist in the making. Open to internships.",sde:"Full-stack web apps with React, Next.js, Node.js and MongoDB.",ds:"Machine learning pipelines, feature engineering and data analysis in Python."};
const EXP=[
 {t:"Runner Up, Game Track · Sanskrit Tech Hackathon",d:"22 to 24 Aug 2025 · Sanskrit Club, IIT Roorkee",p:"Placed second in the Game Track. Certificate of Merit issued 17 Dec 2025.",c:"certificates/sanskrit-hackathon.jpg",th:"certificates/sanskrit-hackathon-thumb.jpg",pdf:"certificates/sanskrit-hackathon.pdf"},
 {t:"AI Tools & Claude Workshop · Be10X",d:"Certificate of completion · 1 Dec 2026",p:"Workshop on using AI tools to build presentations, analyse data, and code and debug faster.",c:"certificates/be10x-workshop.jpg",th:"certificates/be10x-workshop-thumb.jpg",pdf:"certificates/be10x-workshop.pdf"},
 {t:"JEE Advanced 2024 · All India Rank 8475",d:"2024",p:"JEE Main 2024: All India Rank 11858."}
];
/* Resume files. To update a resume, replace the PDF in the resumes folder and keep the same file name. */
const RESUMES={sde:{pdf:"resumes/Mahak_SDE_Resume.pdf"},ds:{pdf:"resumes/Mahak_DS_Resume.pdf"}};
