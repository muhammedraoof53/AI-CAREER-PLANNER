// ===== PATHFORGE PLANNER JS =====

const totalSteps = 5;
let currentStep = 1;
const answers = {
  interests: [],
  workstyle: '',
  priorities: [],
  education: '',
  name: '',
  pride: '',
  help: ''
};

// Initialize chip selection
document.querySelectorAll('#interests .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('selected');
    const val = chip.dataset.val;
    if (chip.classList.contains('selected')) {
      answers.interests.push(val);
    } else {
      answers.interests = answers.interests.filter(v => v !== val);
    }
  });
});

document.querySelectorAll('#priorities .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const selected = document.querySelectorAll('#priorities .chip.selected');
    if (!chip.classList.contains('selected') && selected.length >= 3) return;
    chip.classList.toggle('selected');
    const val = chip.dataset.val;
    if (chip.classList.contains('selected')) {
      answers.priorities.push(val);
    } else {
      answers.priorities = answers.priorities.filter(v => v !== val);
    }
  });
});

function updateProgress() {
  const pct = (currentStep / totalSteps) * 100;
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressLabel').textContent = `Step ${currentStep} of ${totalSteps}`;
}

function showStep(n) {
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.querySelector(`[data-step="${n}"]`).classList.add('active');
  currentStep = n;
  updateProgress();
}

function nextStep(from) {
  if (from === 1 && answers.interests.length === 0) {
    alert('Please select at least one interest!');
    return;
  }
  if (from === 2) {
    const ws = document.querySelector('input[name="workstyle"]:checked');
    if (!ws) { alert('Please select a work style!'); return; }
    answers.workstyle = ws.value;
  }
  if (from === 3 && answers.priorities.length === 0) {
    alert('Please select at least one priority!');
    return;
  }
  if (from === 4) {
    const ed = document.querySelector('input[name="education"]:checked');
    if (!ed) { alert('Please select your education level!'); return; }
    answers.education = ed.value;
  }
  showStep(from + 1);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep(from) {
  showStep(from - 1);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== GENERATE RESULTS =====
async function generateResults() {
  answers.name = document.getElementById('userName').value;
  answers.pride = document.getElementById('userPride').value;
  answers.help = document.getElementById('userHelp').value;

  if (!answers.pride.trim()) {
    alert("Please tell us one thing you're proud of — it matters!");
    return;
  }

  // Show results step with loading
  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.getElementById('resultsStep').classList.add('active');
  document.getElementById('progressBar').style.width = '100%';
  document.getElementById('progressLabel').textContent = 'Analysis complete';

  // Update name
  const nameDisplay = answers.name ? `${answers.name}'s Career Roadmap` : 'Your Career Roadmap';
  document.getElementById('resultsName').textContent = nameDisplay;

  // Cycle loading messages
  const loadingMessages = [
    'Analyzing your interests...',
    'Mapping career clusters...',
    'Identifying skill gaps...',
    'Building your roadmap...',
    'Almost there...'
  ];
  let msgIndex = 0;
  const msgEl = document.getElementById('loaderText');
  const msgInterval = setInterval(() => {
    msgIndex = (msgIndex + 1) % loadingMessages.length;
    msgEl.textContent = loadingMessages[msgIndex];
  }, 1200);

  try {
    const prompt = `You are PathForge, an expert AI career counselor. Analyze this student's profile and generate personalized career recommendations.

STUDENT PROFILE:
- Interests: ${answers.interests.join(', ')}
- Work Style: ${answers.workstyle}
- Career Priorities: ${answers.priorities.join(', ')}
- Education: ${answers.education}
- Proud Achievement: "${answers.pride}"
- People seek their help for: "${answers.help}"

Generate exactly 3 career path recommendations (1 primary best match, 2 alternatives).

Respond ONLY with valid JSON in this exact format:
{
  "careers": [
    {
      "title": "Career Title",
      "match": "95% Match",
      "description": "2-3 sentence description of this career and why it fits this student",
      "salary": "₹4–8 LPA entry level",
      "timeline": "12–18 months to first job",
      "demand": "High demand",
      "roadmap": [
        "Step 1: Specific action",
        "Step 2: Specific action",
        "Step 3: Specific action",
        "Step 4: Specific action"
      ],
      "isPrimary": true
    },
    {
      "title": "Career Title 2",
      "match": "88% Match",
      "description": "Description",
      "salary": "₹3–6 LPA entry level",
      "timeline": "6–12 months to first job",
      "demand": "Growing",
      "roadmap": ["Step 1", "Step 2", "Step 3"],
      "isPrimary": false
    },
    {
      "title": "Career Title 3",
      "match": "82% Match",
      "description": "Description",
      "salary": "₹3–5 LPA entry level",
      "timeline": "6–9 months to first job",
      "demand": "Stable",
      "roadmap": ["Step 1", "Step 2", "Step 3"],
      "isPrimary": false
    }
  ]
}

Make the advice highly specific to this student's actual interests and achievements. Use Indian salary ranges. Be encouraging but realistic.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }]
      })
    });

    clearInterval(msgInterval);
    const data = await response.json();
    const text = data.content.map(i => i.text || '').join('');
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);

    renderResults(parsed.careers);

  } catch (err) {
    clearInterval(msgInterval);
    console.error('API Error:', err);
    // Fallback results based on interests
    renderFallback();
  }
}

function renderResults(careers) {
  document.getElementById('loadingState').style.display = 'none';
  document.getElementById('resultsContent').style.display = 'block';

  const container = document.getElementById('careerCards');
  container.innerHTML = '';

  careers.forEach((career, i) => {
    const card = document.createElement('div');
    card.className = `result-card ${career.isPrimary ? '' : 'secondary'}`;
    card.style.animationDelay = `${i * 0.15}s`;

    card.innerHTML = `
      <div class="rc-header">
        <div class="rc-title">${career.isPrimary ? '⭐ ' : ''}${career.title}</div>
        <div class="rc-match">${career.match}</div>
      </div>
      <p class="rc-desc">${career.description}</p>
      <div class="rc-meta">
        <span class="meta-tag">💰 ${career.salary}</span>
        <span class="meta-tag">⏱ ${career.timeline}</span>
        <span class="meta-tag">📈 ${career.demand}</span>
      </div>
      <div class="rc-steps">
        <h4>// YOUR ROADMAP</h4>
        <div class="roadmap-steps">
          ${career.roadmap.map(step => `
            <div class="roadmap-item">
              <div class="rm-dot"></div>
              <span>${step}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderFallback() {
  // Interest-based fallback mapping
  const interestMap = {
    technology: { title: 'Software Developer', salary: '₹5–12 LPA', timeline: '8–12 months', demand: 'Very High' },
    art: { title: 'UI/UX Designer', salary: '₹4–9 LPA', timeline: '6–10 months', demand: 'High' },
    science: { title: 'Research Analyst', salary: '₹4–8 LPA', timeline: '12–18 months', demand: 'Growing' },
    business: { title: 'Business Analyst', salary: '₹5–10 LPA', timeline: '8–12 months', demand: 'High' },
    people: { title: 'HR Manager / Counselor', salary: '₹3–7 LPA', timeline: '6–12 months', demand: 'Stable' },
    writing: { title: 'Content Strategist', salary: '₹3–8 LPA', timeline: '3–6 months', demand: 'Growing' },
    music: { title: 'Music Producer / Sound Designer', salary: '₹2–8 LPA', timeline: '6–18 months', demand: 'Niche' },
    default: { title: 'Digital Marketing Specialist', salary: '₹3–7 LPA', timeline: '4–8 months', demand: 'High' }
  };

  const primary = answers.interests.length > 0
    ? (interestMap[answers.interests[0]] || interestMap.default)
    : interestMap.default;

  const fallback = [
    {
      title: primary.title,
      match: '94% Match',
      description: `Based on your interest in ${answers.interests.slice(0, 2).join(' and ')}, this role aligns well with both your passion and market demand. Your achievement shows you have the drive to succeed in this field.`,
      salary: primary.salary,
      timeline: primary.timeline,
      demand: primary.demand,
      roadmap: [
        'Step 1: Complete a free online course (Coursera / YouTube)',
        'Step 2: Build 2–3 portfolio projects',
        'Step 3: Apply for internships on LinkedIn & Internshala',
        'Step 4: Network and land your first role'
      ],
      isPrimary: true
    },
    {
      title: 'Freelancer / Consultant',
      match: '86% Match',
      description: 'With your skills and interests, you could build an independent freelance business. It offers flexibility and can be started immediately.',
      salary: '₹2–10 LPA (variable)',
      timeline: '2–4 months to first client',
      demand: 'Always in demand',
      roadmap: ['Set up profiles on Fiverr/Upwork', 'Create samples & portfolio', 'Start with smaller projects'],
      isPrimary: false
    },
    {
      title: 'Content Creator / Educator',
      match: '80% Match',
      description: 'Teaching others what you know through YouTube, blogs, or courses is a powerful path that leverages your communication skills.',
      salary: '₹1–15 LPA (scalable)',
      timeline: '3–6 months to grow',
      demand: 'Growing rapidly',
      roadmap: ['Pick a niche based on your knowledge', 'Create consistent content', 'Monetize through ads & courses'],
      isPrimary: false
    }
  ];

  renderResults(fallback);
}

function restartQuiz() {
  answers.interests = [];
  answers.workstyle = '';
  answers.priorities = [];
  answers.education = '';

  document.querySelectorAll('.chip.selected').forEach(c => c.classList.remove('selected'));
  document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
  document.getElementById('userName').value = '';
  document.getElementById('userPride').value = '';
  document.getElementById('userHelp').value = '';

  document.getElementById('loadingState').style.display = 'flex';
  document.getElementById('loadingState').style.flexDirection = 'column';
  document.getElementById('loadingState').style.alignItems = 'center';
  document.getElementById('resultsContent').style.display = 'none';

  showStep(1);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Init
updateProgress();
