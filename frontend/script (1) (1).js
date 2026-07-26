const API_BASE = window.location.origin;

// Mobile nav toggle
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// ---- Load courses ----
async function loadCourses() {
  try {
    const res = await fetch(`${API_BASE}/api/courses`);
    const courses = await res.json();
    const grid = document.getElementById('courseGrid');
    grid.innerHTML = courses.map(c => `
      <div class="course-card">
        <div class="icon">${c.icon}</div>
        <span>${c.name}</span>
      </div>
    `).join('');
  } catch (e) {
    console.error('Failed to load courses', e);
  }
}

// ---- Load stats ----
async function loadStats() {
  try {
    const res = await fetch(`${API_BASE}/api/stats`);
    const stats = await res.json();
    const grid = document.getElementById('statsGrid');
    grid.innerHTML = stats.map(s => `
      <div class="stat-item">
        <div class="num">${s.value}</div>
        <div class="label">${s.label}</div>
      </div>
    `).join('');
  } catch (e) {
    console.error('Failed to load stats', e);
  }
}

// ---- Load notices ----
async function loadNotices() {
  try {
    const res = await fetch(`${API_BASE}/api/notices`);
    const notices = await res.json();
    const list = document.getElementById('noticeList');
    list.innerHTML = notices.map(n => `
      <li><span class="badge">NEW</span>${n.title} — <em>${n.date}</em></li>
    `).join('');
  } catch (e) {
    console.error('Failed to load notices', e);
  }
}

// ---- Certificate verification ----
document.getElementById('verifyForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const certNo = document.getElementById('certInput').value.trim();
  const resultEl = document.getElementById('verifyResult');
  resultEl.textContent = 'Checking...';
  resultEl.style.color = '#6b6461';
  try {
    const res = await fetch(`${API_BASE}/api/verify-certificate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ certNo })
    });
    const data = await res.json();
    if (data.valid) {
      resultEl.textContent = `✔ Valid certificate — ${data.studentName}, ${data.course} (${data.year})`;
      resultEl.style.color = '#1a7a3c';
    } else {
      resultEl.textContent = '✘ No certificate found with this number.';
      resultEl.style.color = '#b02a2a';
    }
  } catch (err) {
    resultEl.textContent = 'Something went wrong. Please try again.';
    resultEl.style.color = '#b02a2a';
  }
});

// ---- Branch / Admin login (demo only) ----
function handleLoginForm(formId, role) {
  const form = document.getElementById(formId);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inputs = form.querySelectorAll('input');
    const id = inputs[0].value.trim();
    const password = inputs[1].value.trim();
    try {
      const res = await fetch(`${API_BASE}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, id, password })
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      alert('Login failed. Please try again.');
    }
  });
}
handleLoginForm('branchLoginForm', 'branch');
handleLoginForm('adminLoginForm', 'admin');

loadCourses();
loadStats();
loadNotices();
