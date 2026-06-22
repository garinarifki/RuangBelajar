/* ================= DATA: COURSES & QUIZZES ================= */
const COURSES = [
  {
    id: "matematika-dasar",
    title: "Matematika Dasar",
    icon: "∑",
    color: "#E8DDC9",
    desc: "Bilangan, pecahan, dan aljabar sederhana untuk pemula.",
    lessons: [
      { title: "Mengenal Bilangan Bulat", body: `<p>Bilangan bulat terdiri dari bilangan positif, nol, dan bilangan negatif. Contohnya: <code>...,-2,-1,0,1,2,...</code></p><p>Bilangan bulat dipakai untuk menghitung hal yang tidak bisa pecahan, misalnya jumlah orang atau suhu di bawah nol.</p><p>Sifat penting: penjumlahan dua bilangan bulat selalu menghasilkan bilangan bulat juga (sifat tertutup).</p>` },
      { title: "Operasi Pecahan", body: `<p>Pecahan menyatakan bagian dari keseluruhan, ditulis sebagai <code>a/b</code> di mana <code>b ≠ 0</code>.</p><p>Untuk menjumlahkan pecahan, samakan dulu penyebutnya:</p><pre>1/2 + 1/3 = 3/6 + 2/6 = 5/6</pre><p>Untuk mengalikan pecahan, kalikan langsung pembilang dengan pembilang dan penyebut dengan penyebut.</p>` },
      { title: "Pengenalan Aljabar", body: `<p>Aljabar memakai huruf (variabel) untuk mewakili angka yang belum diketahui, misalnya <code>x</code> atau <code>y</code>.</p><p>Contoh persamaan sederhana:</p><pre>2x + 4 = 10
2x = 6
x = 3</pre><p>Tujuannya adalah mengisolasi variabel di satu sisi persamaan.</p>` }
    ]
  },
  {
    id: "bahasa-inggris",
    title: "Bahasa Inggris Pemula",
    icon: "Ab",
    color: "#D9E3DA",
    desc: "Grammar dasar, kosakata harian, dan latihan percakapan.",
    lessons: [
      { title: "Simple Present Tense", body: `<p>Simple present dipakai untuk kebiasaan, fakta umum, dan jadwal tetap.</p><p>Rumus: <code>Subject + Verb (s/es)</code></p><pre>She reads a book every night.
They play football on Sundays.</pre><p>Tambahkan <code>-s</code> atau <code>-es</code> untuk subjek tunggal orang ketiga (he, she, it).</p>` },
      { title: "Kosakata Sehari-hari", body: `<p>Beberapa kata penting yang sering dipakai dalam percakapan harian:</p><pre>Good morning - Selamat pagi
Thank you - Terima kasih
Excuse me - Permisi
How are you? - Apa kabar?</pre><p>Latih pengucapan setiap kata dengan mendengarkan native speaker secara rutin.</p>` },
      { title: "Membuat Kalimat Tanya", body: `<p>Kalimat tanya dalam bahasa Inggris biasanya diawali kata tanya (wh-question) atau auxiliary verb.</p><pre>What is your name?
Do you like coffee?
Where do you live?</pre><p>Untuk pertanyaan ya/tidak, gunakan <code>do/does</code> di awal kalimat.</p>` }
    ]
  },
  {
    id: "dasar-pemrograman",
    title: "Dasar Pemrograman",
    icon: "</>",
    color: "#DCE6EE",
    desc: "Konsep dasar logika pemrograman dengan contoh sederhana.",
    lessons: [
      { title: "Apa itu Variabel?", body: `<p>Variabel adalah tempat menyimpan data yang bisa berubah nilainya.</p><pre>let nama = "Budi";
let umur = 20;</pre><p>Setiap variabel punya nama dan menyimpan satu nilai pada satu waktu.</p>` },
      { title: "Percabangan (If-Else)", body: `<p>Percabangan dipakai untuk membuat keputusan dalam program.</p><pre>if (nilai >= 75) {
  console.log("Lulus");
} else {
  console.log("Belum lulus");
}</pre><p>Kondisi di dalam tanda kurung akan dicek, jika benar maka blok pertama dijalankan.</p>` },
      { title: "Perulangan (Loop)", body: `<p>Perulangan dipakai untuk menjalankan kode yang sama berkali-kali.</p><pre>for (let i = 1; i <= 5; i++) {
  console.log(i);
}</pre><p>Loop ini akan mencetak angka 1 sampai 5 secara berurutan.</p>` }
    ]
  },
  {
    id: "ipa-dasar",
    title: "IPA: Sains Sederhana",
    icon: "⚛",
    color: "#EFE0D6",
    desc: "Konsep dasar biologi, fisika, dan kimia untuk pemula.",
    lessons: [
      { title: "Siklus Air", body: `<p>Siklus air terdiri dari beberapa tahap: evaporasi, kondensasi, presipitasi, dan infiltrasi.</p><p>Air laut menguap karena panas matahari (evaporasi), naik ke atas dan membentuk awan (kondensasi), lalu turun sebagai hujan (presipitasi).</p>` },
      { title: "Hukum Newton I", body: `<p>Hukum Newton pertama menyatakan: benda diam akan tetap diam, dan benda bergerak akan tetap bergerak lurus beraturan, kecuali ada gaya luar yang memengaruhinya.</p><p>Hukum ini juga disebut hukum kelembaman (inersia).</p>` }
    ]
  }
];

const QUIZZES = [
  {
    id: "quiz-matematika",
    title: "Kuis Matematika Dasar",
    icon: "∑",
    questions: [
      { q: "Berapakah hasil dari 3/4 + 1/4?", options: ["1", "1/2", "4/8", "2"], answer: 0 },
      { q: "Manakah yang termasuk bilangan bulat negatif?", options: ["0.5", "-3", "2/3", "7"], answer: 1 },
      { q: "Jika 2x + 6 = 14, berapa nilai x?", options: ["3", "4", "5", "8"], answer: 1 },
      { q: "Hasil dari 5 x 1/5 adalah?", options: ["0", "1", "5", "1/5"], answer: 1 }
    ]
  },
  {
    id: "quiz-inggris",
    title: "Kuis Bahasa Inggris",
    icon: "Ab",
    questions: [
      { q: "Pilih bentuk yang benar: 'She ___ to school every day.'", options: ["go", "goes", "going", "gone"], answer: 1 },
      { q: "'Excuse me' artinya...", options: ["Selamat pagi", "Terima kasih", "Permisi", "Sampai jumpa"], answer: 2 },
      { q: "Manakah kalimat tanya yang benar?", options: ["You like coffee?", "Do you like coffee?", "Does you like coffee?", "Like you coffee?"], answer: 1 }
    ]
  },
  {
    id: "quiz-pemrograman",
    title: "Kuis Dasar Pemrograman",
    icon: "</>",
    questions: [
      { q: "Apa fungsi variabel dalam program?", options: ["Mencetak halaman", "Menyimpan nilai/data", "Menghapus file", "Mendesain tampilan"], answer: 1 },
      { q: "Kode 'if (nilai >= 75)' digunakan untuk?", options: ["Perulangan", "Percabangan/keputusan", "Menyimpan variabel", "Mencetak teks"], answer: 1 },
      { q: "Loop 'for (let i=1; i<=5; i++)' akan berjalan berapa kali?", options: ["3 kali", "4 kali", "5 kali", "6 kali"], answer: 2 }
    ]
  }
];

/* ================= STORAGE HELPERS (localStorage) ================= */
const DB_KEY = "ruang_belajar_users_v1";
const SESSION_KEY = "ruang_belajar_session_v1";

function loadUsers(){
  try{ return JSON.parse(localStorage.getItem(DB_KEY)) || {}; }catch(e){ return {}; }
}
function saveUsers(users){ localStorage.setItem(DB_KEY, JSON.stringify(users)); }

function getSession(){
  try{ return JSON.parse(localStorage.getItem(SESSION_KEY)); }catch(e){ return null; }
}
function setSession(email){ localStorage.setItem(SESSION_KEY, JSON.stringify({email})); }
function clearSession(){ localStorage.removeItem(SESSION_KEY); }

function defaultUserData(name, email){
  return {
    name, email, password: "",
    createdAt: Date.now(),
    completedLessons: {},   // { courseId: { lessonIndex: true } }
    quizScores: {},         // { quizId: bestScore }
    quizCount: 0,
    notes: [],              // [{id, text, date}]
    streak: 1,
    lastVisit: new Date().toDateString()
  };
}

let currentUser = null; // email key

function getCurrentUserData(){
  const users = loadUsers();
  return users[currentUser];
}
function updateCurrentUserData(mutator){
  const users = loadUsers();
  mutator(users[currentUser]);
  saveUsers(users);
}

/* ================= AUTH ================= */
function switchTab(tab){
  document.getElementById('tab-login').classList.toggle('active', tab==='login');
  document.getElementById('tab-register').classList.toggle('active', tab==='register');
  document.getElementById('form-login').style.display = tab==='login' ? 'block':'none';
  document.getElementById('form-register').style.display = tab==='register' ? 'block':'none';
  document.getElementById('login-error').style.display = 'none';
}

function showLoginError(msg){
  const el = document.getElementById('login-error');
  el.textContent = msg;
  el.style.display = 'block';
}

function doRegister(e){
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const password = document.getElementById('reg-password').value;

  const users = loadUsers();
  if(users[email]){
    showLoginError("Email ini sudah terdaftar. Coba masuk saja.");
    return false;
  }
  const data = defaultUserData(name, email);
  data.password = password;
  users[email] = data;
  saveUsers(users);
  setSession(email);
  currentUser = email;
  enterApp();
  return false;
}

function doLogin(e){
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const users = loadUsers();

  if(!users[email]){
    showLoginError("Email belum terdaftar. Silakan daftar dulu.");
    return false;
  }
  if(users[email].password !== password){
    showLoginError("Kata sandi salah. Coba lagi.");
    return false;
  }
  setSession(email);
  currentUser = email;
  enterApp();
  return false;
}

function demoLogin(){
  const email = "demo@ruangbelajar.id";
  const users = loadUsers();
  if(!users[email]){
    const data = defaultUserData("Tamu Demo", email);
    data.password = "demo";
    users[email] = data;
    saveUsers(users);
  }
  setSession(email);
  currentUser = email;
  enterApp();
}

function doLogout(){
  clearSession();
  currentUser = null;
  document.getElementById('app').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
}

function enterApp(){
  // streak logic
  updateCurrentUserData(u => {
    const today = new Date().toDateString();
    if(u.lastVisit !== today){
      const last = new Date(u.lastVisit);
      const diffDays = Math.round((new Date(today) - last) / 86400000);
      u.streak = diffDays === 1 ? (u.streak||0) + 1 : 1;
      u.lastVisit = today;
    }
  });

  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  renderUserChips();
  renderDashboard();
  renderCoursesList();
  renderQuizArea();
  renderNotes();
  renderProfile();
  goView('dashboard');
}

/* ================= VIEW NAVIGATION ================= */
function goView(view){
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  const navBtn = document.querySelector(`.nav-item[data-view="${view}"]`);
  if(navBtn) navBtn.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

/* ================= RENDER: USER CHIPS / PROFILE ================= */
function initials(name){
  return name.split(' ').map(p=>p[0]).slice(0,2).join('').toUpperCase();
}

function renderUserChips(){
  const u = getCurrentUserData();
  document.getElementById('sidebar-name').textContent = u.name;
  document.getElementById('sidebar-avatar').textContent = initials(u.name);
  document.getElementById('greeting').textContent = `Halo, ${u.name.split(' ')[0]} 👋`;
  document.getElementById('streak-count').textContent = u.streak || 1;
}

function renderProfile(){
  const u = getCurrentUserData();
  document.getElementById('profile-name').textContent = u.name;
  document.getElementById('profile-email').textContent = u.email;
  document.getElementById('profile-avatar').textContent = initials(u.name);
  document.getElementById('p-lessons').textContent = countCompletedLessons(u);
  document.getElementById('p-quiz').textContent = u.quizCount || 0;
  document.getElementById('p-streak').textContent = u.streak || 1;
}

function countCompletedLessons(u){
  let count = 0;
  Object.values(u.completedLessons || {}).forEach(course => {
    count += Object.values(course).filter(Boolean).length;
  });
  return count;
}

function totalLessons(){
  return COURSES.reduce((sum,c) => sum + c.lessons.length, 0);
}

/* ================= RENDER: DASHBOARD ================= */
function renderDashboard(){
  const u = getCurrentUserData();
  const completed = countCompletedLessons(u);
  const total = totalLessons();
  const pct = total ? Math.round((completed/total)*100) : 0;

  document.getElementById('stat-progress').textContent = pct + '%';
  document.getElementById('stat-progress-bar').style.width = pct + '%';
  document.getElementById('stat-lessons').textContent = completed + ' / ' + total;
  document.getElementById('stat-quiz').textContent = u.quizCount || 0;

  // courses preview (max 3, prioritizing in-progress)
  const wrap = document.getElementById('dashboard-courses');
  wrap.innerHTML = '';
  COURSES.slice(0,3).forEach(course => {
    wrap.appendChild(buildCourseCard(course));
  });

  // recent notes preview
  const noteWrap = document.getElementById('dashboard-notes');
  noteWrap.innerHTML = '';
  const recent = (u.notes||[]).slice(-3).reverse();
  if(recent.length === 0){
    noteWrap.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><div class="ic">✎</div><p>Belum ada catatan. Tambahkan di menu Catatan.</p></div>`;
  } else {
    recent.forEach(n => {
      const div = document.createElement('div');
      div.className = 'note-card';
      div.style.minHeight = 'auto';
      div.innerHTML = `<div style="font-size:13.5px; line-height:1.6;">${escapeHtml(n.text)}</div><div class="note-date">${n.date}</div>`;
      noteWrap.appendChild(div);
    });
  }
}

function buildCourseCard(course){
  const u = getCurrentUserData();
  const doneMap = (u.completedLessons && u.completedLessons[course.id]) || {};
  const doneCount = Object.values(doneMap).filter(Boolean).length;
  const pct = Math.round((doneCount / course.lessons.length) * 100);

  const card = document.createElement('div');
  card.className = 'course-card';
  card.onclick = () => openCourse(course.id);
  card.innerHTML = `
    <div class="course-banner" style="background:${course.color};">
      ${course.icon}
      ${pct === 100 ? '<div class="badge">Selesai ✓</div>' : ''}
    </div>
    <div class="course-body">
      <h4>${course.title}</h4>
      <p>${course.desc}</p>
      <div class="course-progress-row">
        <div class="bar-bg"><div class="bar-fill" style="width:${pct}%;"></div></div>
        <span>${pct}%</span>
      </div>
    </div>
  `;
  return card;
}

function renderCoursesList(){
  const wrap = document.getElementById('courses-list');
  wrap.innerHTML = '';
  COURSES.forEach(course => wrap.appendChild(buildCourseCard(course)));
}

/* ================= LESSON VIEW ================= */
let activeCourseId = null;
let activeLessonIndex = 0;

function openCourse(courseId){
  activeCourseId = courseId;
  activeLessonIndex = 0;
  goView('lesson');
  renderLessonView();
}

function renderLessonView(){
  const course = COURSES.find(c => c.id === activeCourseId);
  if(!course) return;
  document.getElementById('lesson-course-name').textContent = 'Kelas';
  document.getElementById('lesson-course-title').textContent = course.title;

  const u = getCurrentUserData();
  const doneMap = (u.completedLessons && u.completedLessons[course.id]) || {};

  // lesson list
  const listEl = document.getElementById('lesson-list');
  listEl.innerHTML = '';
  course.lessons.forEach((lesson, idx) => {
    const item = document.createElement('div');
    item.className = 'lesson-item' + (idx===activeLessonIndex ? ' active':'') + (doneMap[idx] ? ' done':'');
    item.onclick = () => { activeLessonIndex = idx; renderLessonView(); };
    item.innerHTML = `<div class="check">${doneMap[idx] ? '✓':''}</div><div>${idx+1}. ${lesson.title}</div>`;
    listEl.appendChild(item);
  });

  // content
  const lesson = course.lessons[activeLessonIndex];
  const contentEl = document.getElementById('lesson-content');
  contentEl.innerHTML = `
    <h3>${lesson.title}</h3>
    <div class="body-text">${lesson.body}</div>
    <div class="lesson-nav-btns">
      <button class="btn-ghost" ${activeLessonIndex===0?'disabled':''} onclick="prevLesson()">← Sebelumnya</button>
      <button class="btn-primary" style="width:auto; padding:10px 22px;" onclick="completeLesson()">
        ${doneMap[activeLessonIndex] ? 'Sudah selesai ✓ — lanjut' : 'Tandai selesai & lanjut'}
      </button>
    </div>
  `;
}

function prevLesson(){
  if(activeLessonIndex > 0){ activeLessonIndex--; renderLessonView(); }
}

function completeLesson(){
  updateCurrentUserData(u => {
    if(!u.completedLessons) u.completedLessons = {};
    if(!u.completedLessons[activeCourseId]) u.completedLessons[activeCourseId] = {};
    u.completedLessons[activeCourseId][activeLessonIndex] = true;
  });
  showToast('Pelajaran ditandai selesai 🎉');

  const course = COURSES.find(c => c.id === activeCourseId);
  if(activeLessonIndex < course.lessons.length - 1){
    activeLessonIndex++;
  }
  renderLessonView();
  renderDashboard();
  renderCoursesList();
  renderProfile();
}

/* ================= QUIZ ================= */
let activeQuiz = null;
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function renderQuizArea(){
  const wrap = document.getElementById('quiz-area');
  wrap.innerHTML = '';
  const u = getCurrentUserData();

  const grid = document.createElement('div');
  grid.className = 'course-grid';
  QUIZZES.forEach(quiz => {
    const best = (u.quizScores && u.quizScores[quiz.id]) || null;
    const card = document.createElement('div');
    card.className = 'course-card';
    card.onclick = () => startQuiz(quiz.id);
    card.innerHTML = `
      <div class="course-banner" style="background:var(--accent-light);">${quiz.icon}</div>
      <div class="course-body">
        <h4>${quiz.title}</h4>
        <p>${quiz.questions.length} soal pilihan ganda</p>
        ${best !== null ? `<div style="font-size:12px; color:var(--good); font-weight:700;">Skor terbaik: ${best}/${quiz.questions.length}</div>` : `<div style="font-size:12px; color:var(--ink-soft);">Belum dikerjakan</div>`}
      </div>
    `;
    grid.appendChild(card);
  });
  wrap.appendChild(grid);
}

function startQuiz(quizId){
  activeQuiz = QUIZZES.find(q => q.id === quizId);
  quizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion(){
  const wrap = document.getElementById('quiz-area');
  const total = activeQuiz.questions.length;

  if(quizIndex >= total){
    // finished
    updateCurrentUserData(u => {
      if(!u.quizScores) u.quizScores = {};
      const prevBest = u.quizScores[activeQuiz.id] || 0;
      u.quizScores[activeQuiz.id] = Math.max(prevBest, quizScore);
      u.quizCount = (u.quizCount || 0) + 1;
    });
    renderDashboard();
    renderProfile();

    wrap.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-result">
          <div class="score-num">${quizScore}/${total}</div>
          <div class="score-label">${scoreMessage(quizScore, total)}</div>
        </div>
        <div style="display:flex; gap:10px; justify-content:center;">
          <button class="btn-ghost" onclick="renderQuizArea()">Pilih kuis lain</button>
          <button class="btn-primary" style="width:auto; padding:10px 22px;" onclick="startQuiz('${activeQuiz.id}')">Coba lagi</button>
        </div>
      </div>
    `;
    return;
  }

  quizAnswered = false;
  const q = activeQuiz.questions[quizIndex];
  const pct = Math.round((quizIndex/total)*100);

  wrap.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-progress">Soal ${quizIndex+1} dari ${total}</div>
      <div class="quiz-bar-bg"><div class="quiz-bar-fill" style="width:${pct}%;"></div></div>
      <div class="quiz-q">${q.q}</div>
      <div id="quiz-options"></div>
      <div class="quiz-feedback" id="quiz-feedback"></div>
      <div class="lesson-nav-btns" style="border:none; padding-top:10px; justify-content:flex-end;">
        <button class="btn-primary" style="width:auto; padding:10px 22px; display:none;" id="quiz-next-btn" onclick="nextQuizQuestion()">
          ${quizIndex === total-1 ? 'Lihat hasil' : 'Soal berikutnya →'}
        </button>
      </div>
    </div>
  `;

  const optWrap = document.getElementById('quiz-options');
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = opt;
    btn.onclick = () => selectQuizAnswer(idx);
    optWrap.appendChild(btn);
  });
}

function selectQuizAnswer(idx){
  if(quizAnswered) return;
  quizAnswered = true;
  const q = activeQuiz.questions[quizIndex];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach((btn, i) => {
    btn.disabled = true;
    if(i === q.answer) btn.classList.add('correct');
    if(i === idx && idx !== q.answer) btn.classList.add('wrong');
  });

  const fb = document.getElementById('quiz-feedback');
  fb.classList.add('show');
  if(idx === q.answer){
    quizScore++;
    fb.classList.add('ok');
    fb.textContent = '✓ Benar! Mantap.';
  } else {
    fb.classList.add('no');
    fb.textContent = `✗ Belum tepat. Jawaban yang benar: "${q.options[q.answer]}"`;
  }
  document.getElementById('quiz-next-btn').style.display = 'inline-block';
}

function nextQuizQuestion(){
  quizIndex++;
  renderQuizQuestion();
}

function scoreMessage(score, total){
  const ratio = score/total;
  if(ratio === 1) return 'Sempurna! Kamu menguasai materi ini. 🏆';
  if(ratio >= 0.7) return 'Bagus sekali, sedikit lagi sempurna!';
  if(ratio >= 0.4) return 'Lumayan, coba pelajari lagi materinya ya.';
  return 'Yuk pelajari lagi materinya, lalu coba kuis ini sekali lagi.';
}

/* ================= NOTES ================= */
function renderNotes(){
  const u = getCurrentUserData();
  const wrap = document.getElementById('notes-list');
  wrap.innerHTML = '';
  const notes = u.notes || [];
  if(notes.length === 0){
    wrap.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><div class="ic">✎</div><p>Belum ada catatan. Mulai tulis catatan belajar pertamamu di atas.</p></div>`;
    return;
  }
  notes.slice().reverse().forEach(note => {
    const card = document.createElement('div');
    card.className = 'note-card';
    card.innerHTML = `
      <button class="note-del" onclick="deleteNote('${note.id}')">✕</button>
      <textarea readonly>${escapeHtml(note.text)}</textarea>
      <div class="note-date">${note.date}</div>
    `;
    wrap.appendChild(card);
  });
}

function addNote(){
  const input = document.getElementById('new-note-input');
  const text = input.value.trim();
  if(!text) return;
  updateCurrentUserData(u => {
    if(!u.notes) u.notes = [];
    u.notes.push({ id: 'n' + Date.now(), text, date: new Date().toLocaleDateString('id-ID', {day:'numeric', month:'short', year:'numeric'}) });
  });
  input.value = '';
  renderNotes();
  renderDashboard();
  showToast('Catatan disimpan');
}

document.addEventListener('keydown', e => {
  if(e.target && e.target.id === 'new-note-input' && e.key === 'Enter'){
    addNote();
  }
});

function deleteNote(id){
  updateCurrentUserData(u => {
    u.notes = (u.notes || []).filter(n => n.id !== id);
  });
  renderNotes();
  renderDashboard();
  showToast('Catatan dihapus');
}

/* ================= UTIL ================= */
function escapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

let toastTimer = null;
function showToast(msg){
  const toast = document.getElementById('toast');
  document.getElementById('toast-text').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ================= INIT: auto-login if session exists ================= */
(function init(){
  const session = getSession();
  const users = loadUsers();
  if(session && users[session.email]){
    currentUser = session.email;
    enterApp();
  }
})();
