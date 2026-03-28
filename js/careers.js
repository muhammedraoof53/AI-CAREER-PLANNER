// ===== PATHFORGE CAREERS DATA =====

const CAREERS = [
  {
    id: 1, icon: '💻', title: 'Software Developer', cat: 'tech',
    desc: 'Build applications, websites, and systems that power the modern world.',
    salary: '₹5–25 LPA',
    skills: ['Python', 'JavaScript', 'Data Structures', 'Git', 'Problem Solving'],
    roadmap: ['Learn programming basics (Python/JS)', 'Build 3 projects', 'Learn version control (Git)', 'Apply for internships', 'Get your first job'],
    fullDesc: 'Software developers design, build, and maintain computer programs. From mobile apps to large enterprise systems, this field offers one of the highest demand-to-supply ratios in India. You can specialize in frontend, backend, full-stack, or mobile development.',
    demand: 'Very High', timeline: '8–14 months'
  },
  {
    id: 2, icon: '🎨', title: 'UI/UX Designer', cat: 'creative',
    desc: 'Design intuitive, beautiful digital experiences that millions of people use.',
    salary: '₹4–15 LPA',
    skills: ['Figma', 'Design Thinking', 'Prototyping', 'User Research', 'Wireframing'],
    roadmap: ['Learn design tools (Figma/Adobe XD)', 'Study design fundamentals', 'Redesign 3 existing apps', 'Build a portfolio', 'Apply to startups'],
    fullDesc: 'UX/UI designers bridge the gap between users and technology. You\'ll conduct research, build wireframes, and create visually compelling interfaces. This is one of the fastest-growing careers in India\'s booming tech ecosystem.',
    demand: 'High', timeline: '6–10 months'
  },
  {
    id: 3, icon: '📊', title: 'Data Analyst', cat: 'tech',
    desc: 'Turn raw data into insights that drive business decisions.',
    salary: '₹4–18 LPA',
    skills: ['Excel', 'SQL', 'Python/R', 'Power BI', 'Statistics'],
    roadmap: ['Master Excel & SQL', 'Learn Python (Pandas)', 'Take a data analytics course', 'Work on Kaggle datasets', 'Land an analyst role'],
    fullDesc: 'Data analysts collect, process and interpret data to help organizations make smarter decisions. With every company becoming data-driven, this skill is incredibly valuable across every industry.',
    demand: 'Very High', timeline: '8–12 months'
  },
  {
    id: 4, icon: '🤖', title: 'AI/ML Engineer', cat: 'tech',
    desc: 'Build intelligent systems that learn and make decisions automatically.',
    salary: '₹8–40 LPA',
    skills: ['Python', 'TensorFlow', 'Statistics', 'Machine Learning', 'Deep Learning'],
    roadmap: ['Strong Python & math foundation', 'Learn ML with scikit-learn', 'Study deep learning', 'Build AI projects', 'Apply to AI companies'],
    fullDesc: 'Machine learning engineers build systems that learn from data. This is one of the highest-paying and most in-demand fields globally. The barrier is high — you need strong math and coding — but the rewards are massive.',
    demand: 'Explosive', timeline: '18–24 months'
  },
  {
    id: 5, icon: '☁️', title: 'Cloud Engineer', cat: 'tech',
    desc: 'Manage and build infrastructure on AWS, Azure, or Google Cloud.',
    salary: '₹6–25 LPA',
    skills: ['AWS/Azure', 'Linux', 'Docker', 'Networking', 'Security'],
    roadmap: ['Learn Linux basics', 'Get AWS Cloud Practitioner cert', 'Study DevOps tools', 'Build cloud projects', 'Get Solutions Architect cert'],
    fullDesc: 'Cloud engineers manage the infrastructure that powers modern software. As every company migrates to cloud, this is a massive growth area. Certifications from AWS/Azure can fast-track your career dramatically.',
    demand: 'Very High', timeline: '10–16 months'
  },
  {
    id: 6, icon: '🔒', title: 'Cybersecurity Analyst', cat: 'tech',
    desc: 'Protect organizations from hackers and digital threats.',
    salary: '₹5–22 LPA',
    skills: ['Network Security', 'Ethical Hacking', 'Linux', 'Python', 'SIEM tools'],
    roadmap: ['Learn networking fundamentals', 'Get CompTIA Security+ cert', 'Practice on TryHackMe/HackTheBox', 'Specialize in a domain', 'Get CEH certification'],
    fullDesc: 'With cybercrime costs projected to hit $10 trillion globally, security professionals are critically needed. Ethical hackers and security analysts are among the most valued professionals in modern organizations.',
    demand: 'Critical', timeline: '12–18 months'
  },
  {
    id: 7, icon: '📱', title: 'Mobile App Developer', cat: 'tech',
    desc: 'Create iOS and Android apps used by millions.',
    salary: '₹4–20 LPA',
    skills: ['Flutter/React Native', 'Dart/JavaScript', 'APIs', 'Firebase', 'App Store'],
    roadmap: ['Learn Flutter or React Native', 'Build 2 complete apps', 'Publish on Play Store', 'Contribute to open source', 'Apply for mobile dev roles'],
    fullDesc: 'Mobile developers build apps for smartphones. Flutter (by Google) lets you build for both iOS and Android with one codebase — making it the fastest path into mobile development for beginners.',
    demand: 'High', timeline: '8–12 months'
  },
  {
    id: 8, icon: '✍️', title: 'Content Writer / Copywriter', cat: 'creative',
    desc: 'Use words to inform, persuade, and sell for brands and businesses.',
    salary: '₹3–12 LPA',
    skills: ['Writing', 'SEO', 'Research', 'Storytelling', 'Editing'],
    roadmap: ['Write 30 articles to build a voice', 'Learn SEO basics', 'Create a portfolio blog', 'Pitch to clients on LinkedIn', 'Build a writing niche'],
    fullDesc: 'Every brand needs content. Copywriters craft ads, websites, and campaigns. Content writers build authority through articles and blogs. Strong writers who understand SEO can earn very well as freelancers or in-house.',
    demand: 'Growing', timeline: '2–6 months'
  },
  {
    id: 9, icon: '📷', title: 'Graphic Designer', cat: 'creative',
    desc: 'Create visual identities, ads, social content, and more.',
    salary: '₹3–10 LPA',
    skills: ['Photoshop', 'Illustrator', 'Canva', 'Typography', 'Brand Identity'],
    roadmap: ['Master Canva/Adobe tools', 'Study design principles', 'Create 10 portfolio pieces', 'Freelance on Fiverr', 'Build brand clients'],
    fullDesc: 'Graphic designers shape how brands look. From logos to social media posts to packaging, visual design is everywhere. This career offers a great blend of creativity and practical commercial output.',
    demand: 'Stable', timeline: '4–8 months'
  },
  {
    id: 10, icon: '🎬', title: 'Video Editor / Creator', cat: 'creative',
    desc: 'Produce videos for YouTube, brands, films, and social media.',
    salary: '₹3–15 LPA',
    skills: ['Premiere Pro', 'After Effects', 'Color Grading', 'Storytelling', 'Motion Graphics'],
    roadmap: ['Learn Premiere Pro on YouTube', 'Edit videos for others for free', 'Build a YouTube channel', 'Offer freelance editing', 'Land agency work'],
    fullDesc: 'Video is the most consumed content on earth. Brands, creators, and studios all need skilled editors. This career is highly accessible — a good laptop and creativity are your main requirements.',
    demand: 'Very High', timeline: '4–8 months'
  },
  {
    id: 11, icon: '🎵', title: 'Music Producer', cat: 'arts',
    desc: 'Create, record, and mix music for artists and commercial projects.',
    salary: '₹2–20 LPA (variable)',
    skills: ['DAW (FL Studio/Logic)', 'Music Theory', 'Mixing', 'Mastering', 'Sound Design'],
    roadmap: ['Learn a DAW (FL Studio)', 'Study music theory', 'Produce 50 beats', 'Distribute music online', 'Collaborate with artists'],
    fullDesc: 'Music producers craft the sonic landscape of songs. In India, there is growing demand in Bollywood, independent music, and gaming/podcast audio. Most successful producers build their reputation through relentless output.',
    demand: 'Niche but growing', timeline: '12–24 months'
  },
  {
    id: 12, icon: '📣', title: 'Digital Marketing Specialist', cat: 'business',
    desc: 'Grow brands online through SEO, social media, ads, and content.',
    salary: '₹3–15 LPA',
    skills: ['SEO', 'Google Ads', 'Meta Ads', 'Analytics', 'Email Marketing'],
    roadmap: ['Complete Google Digital Marketing cert', 'Run a test ad campaign', 'Build an SEO case study', 'Get certified in Google Analytics', 'Apply to agencies or startups'],
    fullDesc: 'Digital marketers drive online growth. Every business, from local shops to multinational corporations, needs digital visibility. This is one of the easiest high-paying skills to learn online for free.',
    demand: 'Very High', timeline: '4–8 months'
  },
  {
    id: 13, icon: '🧑‍💼', title: 'Business Analyst', cat: 'business',
    desc: 'Bridge the gap between business needs and technology solutions.',
    salary: '₹5–18 LPA',
    skills: ['Data Analysis', 'Requirements Gathering', 'Excel/SQL', 'Communication', 'Process Mapping'],
    roadmap: ['Learn Excel and SQL', 'Study business analysis frameworks', 'Get CBAP or BA certification', 'Apply for junior BA roles', 'Build domain expertise'],
    fullDesc: 'Business analysts figure out what a business needs and translate that into actionable plans. They sit between business stakeholders and technical teams. Great communication + analytical thinking = success.',
    demand: 'High', timeline: '8–14 months'
  },
  {
    id: 14, icon: '💰', title: 'Financial Analyst', cat: 'business',
    desc: 'Analyze investments, budgets, and financial performance.',
    salary: '₹5–20 LPA',
    skills: ['Financial Modeling', 'Excel', 'Accounting', 'Valuation', 'CFA knowledge'],
    roadmap: ['Clear CA Foundation or pursue B.Com', 'Learn financial modeling in Excel', 'Study for CFA Level 1', 'Intern at a bank or firm', 'Build expertise in a sector'],
    fullDesc: 'Financial analysts evaluate investment decisions for corporations, banks, and funds. This career rewards those with strong numerical ability and an interest in how economies and businesses work.',
    demand: 'Stable', timeline: '12–24 months'
  },
  {
    id: 15, icon: '🏢', title: 'HR & People Manager', cat: 'business',
    desc: 'Recruit, develop, and retain talent within organizations.',
    salary: '₹3–12 LPA',
    skills: ['Recruitment', 'Communication', 'Employee Relations', 'HR Software', 'Training & Development'],
    roadmap: ['Study MBA HR or PGDHRM', 'Learn HR tools (Darwinbox, Zoho)', 'Intern at a company', 'Build interviewing skills', 'Start in talent acquisition'],
    fullDesc: 'HR professionals are the backbone of every organization. As companies scale, skilled HR managers become critical for culture, hiring, and performance management. Good people skills are your superpower here.',
    demand: 'Stable', timeline: '12–18 months'
  },
  {
    id: 16, icon: '⚖️', title: 'Lawyer / Legal Professional', cat: 'social',
    desc: 'Advise clients, argue cases, and navigate the legal system.',
    salary: '₹3–30 LPA',
    skills: ['Legal Research', 'Communication', 'Critical Thinking', 'Negotiation', 'Writing'],
    roadmap: ['Complete LLB degree', 'Enroll with Bar Council', 'Intern with a senior advocate', 'Specialize in a legal domain', 'Build client base or join a firm'],
    fullDesc: 'Law is one of the most respected professions in India. From criminal defense to corporate law, the field is vast. Specializations like IP law, startup law, and cybersecurity law are booming in the new economy.',
    demand: 'Stable', timeline: '5–7 years (with degree)'
  },
  {
    id: 17, icon: '🏥', title: 'Healthcare Professional', cat: 'science',
    desc: 'Heal, diagnose, and care for patients as a doctor, nurse, or specialist.',
    salary: '₹4–50 LPA',
    skills: ['Biology/Medicine', 'Patient Care', 'Diagnosis', 'Communication', 'Empathy'],
    roadmap: ['Clear NEET', 'Complete MBBS or B.Sc Nursing', 'Complete internship/residency', 'Specialize if desired', 'Practice or join a hospital'],
    fullDesc: 'Healthcare is the most fundamentally important field. India has a massive shortage of healthcare workers, making this one of the most impactful and recession-proof career choices available.',
    demand: 'Critical', timeline: '5–10 years (with degree)'
  },
  {
    id: 18, icon: '🔬', title: 'Research Scientist', cat: 'science',
    desc: 'Push the boundaries of human knowledge through research and experimentation.',
    salary: '₹5–20 LPA',
    skills: ['Research Methods', 'Statistics', 'Academic Writing', 'Lab Skills', 'Critical Thinking'],
    roadmap: ['Complete B.Sc in a science domain', 'Pursue M.Sc + PhD', 'Publish research papers', 'Work at DRDO/ISRO/IIT labs', 'Build domain expertise'],
    fullDesc: 'Scientists in India work at organizations like ISRO, DRDO, CSIR, and IITs. Emerging fields like biotech, climate science, and quantum computing offer exceptional growth. This is for those who love learning deeply.',
    demand: 'Specialized', timeline: '6–10 years'
  },
  {
    id: 19, icon: '🌿', title: 'Environmental Consultant', cat: 'science',
    desc: 'Help organizations reduce environmental impact and comply with regulations.',
    salary: '₹4–14 LPA',
    skills: ['Environmental Science', 'Policy', 'Data Analysis', 'Reporting', 'GIS'],
    roadmap: ['Degree in Environmental Science', 'Learn GIS tools', 'Intern with NGOs or consultancies', 'Get certified in EIA', 'Build industry clients'],
    fullDesc: 'As India races toward Net Zero commitments, environmental consultants are in high demand. From corporate ESG compliance to government environmental assessments, this career does good and pays well.',
    demand: 'Fast Growing', timeline: '12–18 months (with degree)'
  },
  {
    id: 20, icon: '🎓', title: 'Teacher / Educator', cat: 'social',
    desc: 'Shape the next generation through learning, mentorship, and education.',
    salary: '₹3–12 LPA (govt) or ₹4–20 LPA (EdTech)',
    skills: ['Subject Expertise', 'Communication', 'Curriculum Design', 'Patience', 'EdTech tools'],
    roadmap: ['Complete B.Ed or subject degree', 'Clear TET/CTET for government', 'OR join EdTech platforms (BYJU\'S, Unacademy)', 'Build your personal brand', 'Create courses online'],
    fullDesc: 'Teaching is evolving. Online education has created massive opportunities for subject experts to teach millions via EdTech. If you love your subject and love explaining things, this career is deeply fulfilling and scalable.',
    demand: 'Always High', timeline: '1–3 years'
  },
  {
    id: 21, icon: '🏗️', title: 'Civil / Structural Engineer', cat: 'trades',
    desc: 'Design and build the roads, bridges, and buildings of tomorrow.',
    salary: '₹4–18 LPA',
    skills: ['AutoCAD', 'Structural Analysis', 'Construction Management', 'Math', 'Project Planning'],
    roadmap: ['Complete B.Tech Civil Engineering', 'Learn AutoCAD & Revit', 'Intern at a construction firm', 'Get PE license eventually', 'Specialize in infrastructure'],
    fullDesc: 'India\'s massive infrastructure boom means civil engineers are critically needed. From highways and metro rail to smart cities and commercial buildings, civil engineers shape the physical world.',
    demand: 'Very High', timeline: '4 years (with degree)'
  },
  {
    id: 22, icon: '⚡', title: 'Electrical Engineer', cat: 'trades',
    desc: 'Design and maintain electrical systems, power grids, and electronics.',
    salary: '₹4–20 LPA',
    skills: ['Circuit Design', 'MATLAB', 'Embedded Systems', 'Power Systems', 'AutoCAD Electrical'],
    roadmap: ['Complete B.Tech EEE', 'Learn embedded systems', 'Intern at power/manufacturing companies', 'Specialize in renewable energy or EVs', 'Get licensed'],
    fullDesc: 'Electrical engineers are pivotal in India\'s energy transition — from solar farms to EV charging infrastructure. The push toward renewable energy is creating entirely new specializations for electrical engineers.',
    demand: 'High', timeline: '4 years (with degree)'
  },
  {
    id: 23, icon: '🍳', title: 'Chef / Culinary Professional', cat: 'trades',
    desc: 'Create extraordinary culinary experiences in restaurants, hotels, or as your own brand.',
    salary: '₹3–25 LPA',
    skills: ['Cooking Techniques', 'Food Safety', 'Menu Planning', 'Kitchen Management', 'Creativity'],
    roadmap: ['Join a culinary institute (IIHM, etc.)', 'Stage at top restaurants', 'Build expertise in a cuisine', 'Lead a kitchen or open your own', 'Build a food media presence'],
    fullDesc: 'The F&B industry in India is booming. Executive chefs at 5-star hotels earn generously, and food content creators with specialties can build massive audiences. Passion + skill + persistence is the formula.',
    demand: 'Growing', timeline: '2–4 years'
  },
  {
    id: 24, icon: '🏋️', title: 'Fitness Trainer / Sports Coach', cat: 'social',
    desc: 'Help people reach their physical peak as a trainer, coach, or wellness expert.',
    salary: '₹3–15 LPA',
    skills: ['Exercise Science', 'Nutrition', 'Coaching', 'CPR/First Aid', 'Client Management'],
    roadmap: ['Get ACE or NASM certification', 'Train 10 clients for free to build experience', 'Specialize (strength, yoga, sports-specific)', 'Build an online brand/Instagram', 'Launch online coaching programs'],
    fullDesc: 'India\'s fitness industry is exploding. Certified trainers at premium gyms or with private clientele earn very well. Online fitness coaching has made it possible to scale income to crores without a gym.',
    demand: 'High', timeline: '4–8 months'
  },
  {
    id: 25, icon: '🌐', title: 'Social Media Manager', cat: 'creative',
    desc: 'Build and grow brand presence across Instagram, LinkedIn, Twitter, and more.',
    salary: '₹3–12 LPA',
    skills: ['Content Creation', 'Analytics', 'Copywriting', 'Strategy', 'Video Editing'],
    roadmap: ['Build your own social presence first', 'Learn analytics tools', 'Manage a small brand account', 'Create a portfolio of results', 'Pitch to brands and agencies'],
    fullDesc: 'Every brand needs a social presence. Social media managers create content strategies, post regularly, engage communities, and grow followers. This career is accessible, fast to start, and in constant demand.',
    demand: 'Very High', timeline: '3–6 months'
  }
];

let activeCategory = 'all';
let searchTerm = '';

function init() {
  renderCareers();
}

function renderCareers() {
  const grid = document.getElementById('careersGrid');
  const filtered = CAREERS.filter(c => {
    const matchCat = activeCategory === 'all' || c.cat === activeCategory;
    const matchSearch = !searchTerm ||
      c.title.toLowerCase().includes(searchTerm) ||
      c.desc.toLowerCase().includes(searchTerm) ||
      c.cat.toLowerCase().includes(searchTerm);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:4rem;">No careers found. Try a different search.</div>';
    return;
  }

  grid.innerHTML = filtered.map((c, i) => `
    <div class="career-card" onclick="openModal(${c.id})" style="animation-delay:${i * 0.05}s; animation: fadeUp 0.4s ease both;">
      <div class="cc-icon">${c.icon}</div>
      <div class="cc-title">${c.title}</div>
      <div class="cc-cat">${c.cat.toUpperCase()}</div>
      <div class="cc-desc">${c.desc}</div>
      <div class="cc-salary">Salary: <span>${c.salary}</span></div>
    </div>
  `).join('');
}

function filterByCategory(cat, el) {
  activeCategory = cat;
  document.querySelectorAll('.fchip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderCareers();
}

function filterCareers() {
  searchTerm = document.getElementById('searchInput').value.toLowerCase();
  renderCareers();
}

function openModal(id) {
  const career = CAREERS.find(c => c.id === id);
  if (!career) return;

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-icon">${career.icon}</div>
    <div class="modal-title">${career.title}</div>
    <div class="modal-cat">// ${career.cat.toUpperCase()} — ${career.demand}</div>
    <p class="modal-desc">${career.fullDesc}</p>

    <div class="modal-section">
      <h4>Key Skills to Learn</h4>
      <div class="modal-skills">
        ${career.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>

    <div class="modal-section">
      <h4>Your Roadmap</h4>
      <div class="modal-roadmap">
        ${career.roadmap.map((step, i) => `
          <div class="modal-roadmap-item">
            <span class="mr-num">${String(i+1).padStart(2,'0')}</span>
            <span>${step}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="modal-section">
      <h4>Salary Range</h4>
      <div class="modal-salary">${career.salary}</div>
      <div style="color:var(--text-muted);font-size:0.8rem;margin-top:0.3rem;">⏱ Time to first job: ${career.timeline}</div>
    </div>

    <div style="margin-top:2rem;">
      <a href="planner.html" class="btn-primary" style="width:100%;justify-content:center;">Get My Personalized Roadmap →</a>
    </div>
  `;

  document.getElementById('careerModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('careerModal') || !e.target) {
    document.getElementById('careerModal').classList.remove('open');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

init();
