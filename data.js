/* LCSM admin prototype — data.
   Programme names, levels, fees and payment plans come from degreehub.education (Dec 2026).
   Applicants, students, payments and agents are sample data. */
(function () {
  let seed = 7711;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const ri = (a, b) => Math.floor(a + rnd() * (b - a + 1));

  // Real programme directory summary (93 programmes)
  const stages = [
    { name: 'Foundation', count: 18, from: 1000, to: 1000, avg: 1000, color: '#2B5F93' },
    { name: 'Degree', count: 51, from: 1900, to: 6500, avg: 3296, color: '#C9A45C' },
    { name: 'Graduate', count: 4, from: 3000, to: 3000, avg: 3000, color: '#5BA4A4' },
    { name: 'MBA', count: 19, from: 6500, to: 6500, avg: 6500, color: '#173E63' },
    { name: 'DBA', count: 1, from: 6000, to: 6000, avg: 6000, color: '#8E5CD9' }
  ];
  const levels = [['Level 3', 18], ['Level 4', 11], ['Levels 4 & 5', 13], ['Level 5', 18], ['Level 6', 4], ['University top-up', 8], ['Level 7', 18], ['L7 PG diploma (NCC)', 1], ['Professional (NCC)', 1], ['Doctoral', 1]];

  // Real programmes from the directory
  const progRows = [
    ['Foundation', 'Level 3', 'Foundation – Level 3 Diploma In Accountancy', 1000, 'Qualifi'],
    ['Foundation', 'Level 3', 'Foundation – Level 3 Diploma In Business Management (60 Credits)', 1000, 'Qualifi'],
    ['Foundation', 'Level 3', 'Foundation – Level 3 Diploma In Employability and Workplace Skills', 1000, 'Qualifi'],
    ['Foundation', 'Level 3', 'Level 3 Diploma in Cyber Security Management and Operations', 1000, 'Qualifi'],
    ['Foundation', 'Level 3', 'Level 3 Diploma in Data Science', 1000, 'Qualifi'],
    ['Foundation', 'Level 3', 'Level 3 Diploma in Health and Social Care', 1000, 'Qualifi'],
    ['Foundation', 'Level 3', 'Level 3 Diploma in Information Technology', 1000, 'Qualifi'],
    ['Degree', 'Levels 4 & 5', 'Level 4 & 5 Diploma In Accounting and Finance', 3500, 'Qualifi'],
    ['Degree', 'Levels 4 & 5', 'Level 4 & 5 Diploma In Human Resource Management', 3500, 'Qualifi'],
    ['Degree', 'Level 5', 'Level 5 Diploma In Education and Teacher Training', 2500, 'Qualifi'],
    ['Degree', 'Level 5', 'Level 5 Extended Diploma in Cyber Security', 3500, 'Qualifi'],
    ['Degree', 'Level 5', 'Level 5 Diploma in Accounting and Finance', 2500, 'Qualifi'],
    ['Degree', 'Level 5', 'Level 5 Extended Diploma in Information Technology', 3500, 'Qualifi'],
    ['Degree', 'University top-up', 'BSc (Hons) in Cyber Security with Business Management', 6500, 'NCC Education'],
    ['Degree', 'Professional', 'NCC Education Award in Teaching & Training', 0, 'NCC Education'],
    ['Graduate', 'Level 6', 'Level 6 Diploma in Business Administration', 3000, 'Qualifi'],
    ['Graduate', 'Level 6', 'Level 6 Diploma in Professional Sales Management', 3000, 'Qualifi'],
    ['Graduate', 'Level 6', 'Level 6 Diploma in Business Management, Leadership and Innovation', 3000, 'Qualifi'],
    ['Graduate', 'Level 6', 'Level 6 Diploma in Global Teaching Practice', 3000, 'Qualifi'],
    ['MBA', 'Level 7', 'Level 7 Diploma in Human Resource Management', 6500, 'Qualifi'],
    ['MBA', 'Level 7', 'Level 7 Diploma in Project Management', 6500, 'Qualifi'],
    ['MBA', 'Level 7', 'Level 7 Diploma in Risk Management', 6500, 'Qualifi'],
    ['MBA', 'Level 7', 'Level 7 Diploma in Health and Social Care', 6500, 'Qualifi'],
    ['MBA', 'Level 7', 'Level 7 Diploma in Executive Management', 6500, 'Qualifi'],
    ['MBA', 'University top-up', 'MBA Top-up', 6500, 'University partner'],
    ['DBA', 'Doctoral study', 'Doctor of Business Administration (DBA) — EAI', 6000, 'EAI']
  ];
  const programmes = progRows.map((p, i) => ({
    id: 'P' + (100 + i), stage: p[0], level: p[1], name: p[2], fee: p[3], body: p[4],
    plan: p[2].startsWith('BSc') ? '70% / 30%' : (p[3] ? '60% / 40%' : '—'),
    status: p[3] ? 'Published' : 'Enquiry only', apps: ri(2, 48), students: ri(0, 60),
    next: pick(['12 Jan 2027', '2 Feb 2027', '2 Mar 2027']), duration: { Foundation: '6–9 months', Degree: '9–18 months', Graduate: '6–9 months', MBA: '9–12 months', DBA: '36 months' }[p[0]]
  }));

  const first = ['Amina', 'Daniel', 'Priya', 'Oluwaseun', 'Sara', 'Mohammed', 'Grace', 'Wei', 'Fatima', 'James', 'Chloe', 'Hassan', 'Nadia', 'Kwame', 'Elena', 'Tariq', 'Zainab', 'Lucas', 'Ayesha', 'Samuel', 'Mei', 'Omar', 'Hannah', 'Bilal'];
  const last = ['Okafor', 'Evans', 'Sharma', 'Adeyemi', 'Ali', 'Rahman', 'Mensah', 'Chen', 'Hussain', 'Wright', 'Novak', 'Siddiqui', 'Khan', 'Boateng', 'Petrova', 'Malik', 'Bello', 'Silva', 'Qureshi', 'Owusu', 'Lin', 'Farouk', 'Brown', 'Ahmed'];
  const countries = ['United Kingdom', 'Nigeria', 'Pakistan', 'India', 'Ghana', 'United Arab Emirates', 'Saudi Arabia', 'Bangladesh', 'Kenya', 'Sri Lanka'];
  const sources = ['Website form', 'WhatsApp', 'Ask admissions chat', 'Agent', 'Phone', 'Referral'];
  const stagesApp = [['New', 'info'], ['Documents needed', 'warn'], ['Under review', 'info'], ['Offer sent', 'ok'], ['Offer accepted', 'ok'], ['Deposit paid', 'ok'], ['Rejected', 'bad']];
  const applications = [];
  for (let i = 0; i < 28; i++) {
    const pr = programmes[ri(0, programmes.length - 2)];
    const st = stagesApp[i < 5 ? 0 : i < 9 ? 1 : i < 14 ? 2 : i < 19 ? 3 : i < 23 ? 4 : i < 26 ? 5 : 6];
    applications.push({ id: 'APP-' + (2614 - i), name: first[i % 24] + ' ' + last[(i * 7) % 24], country: countries[ri(0, 9)], programme: pr.name, stage: pr.stage, fee: pr.fee || 3000,
      status: st[0], tone: st[1], source: i % 5 === 3 ? 'Agent' : pick(sources), agent: i % 5 === 3 ? pick(['EduBridge Lagos', 'StudyPath Karachi', 'Gulf Learners Dubai']) : '',
      days: ri(0, 12), docs: st[0] === 'Documents needed' ? ri(1, 3) : 0, english: pick(['IELTS 6.0', 'Degree taught in English', 'Interview needed', 'Native speaker']), owner: pick(['Rachel M.', 'Imran S.', 'Joy A.']), submitted: (i < 6 ? 'Today ' : i < 12 ? 'Yesterday ' : ri(10, 18) + ' Dec ') + String(ri(8, 21)).padStart(2, '0') + ':' + String(ri(0, 59)).padStart(2, '0') });
  }
  const students = [];
  for (let i = 0; i < 22; i++) {
    const pr = programmes[ri(0, programmes.length - 2)];
    const fee = pr.fee || 3000, paidPct = pick([0.6, 0.6, 1, 1, 1, 0.7, 0.6]);
    students.push({ id: 'LCSM-' + (40211 + i * 13), name: first[(i + 5) % 24] + ' ' + last[(i * 5 + 3) % 24], programme: pr.name, stage: pr.stage, cohort: pick(['Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026']), country: countries[ri(0, 9)],
      progress: ri(5, 96), units: ri(1, 12) + '/12', lastLogin: pick(['Today', 'Today', 'Yesterday', '3 days ago', '12 days ago']), fee, paid: Math.round(fee * paidPct), status: pick(['Active', 'Active', 'Active', 'At risk', 'Active', 'On break']), lms: i % 9 === 4 ? 'Not activated' : 'Active' });
  }
  const days = [];
  for (let d = 29; d >= 0; d--) { const dt = new Date(2026, 11, 20 - d); const wd = dt.getDay(); days.push({ label: dt.getDate() + ' ' + ['Nov', 'Dec'][dt.getMonth() - 10], enq: Math.round((wd === 0 || wd === 6 ? 9 : 22) * (0.7 + rnd() * 0.6)), apps: Math.round((wd === 0 || wd === 6 ? 3 : 8) * (0.6 + rnd() * 0.8)) }); }
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const revenue = stages.map((s, k) => ({ name: s.name, color: s.color, values: months.map((m, i) => Math.round([9000, 61000, 9000, 39000, 6000][k] * (0.75 + i * 0.07 + rnd() * 0.15))) }));
  const agents = [
    { name: 'EduBridge Lagos', country: 'Nigeria', apps: 64, enrolled: 23, rate: 12, owed: 4140, status: 'Active' },
    { name: 'StudyPath Karachi', country: 'Pakistan', apps: 51, enrolled: 19, rate: 12, owed: 2860, status: 'Active' },
    { name: 'Gulf Learners Dubai', country: 'UAE', apps: 38, enrolled: 15, rate: 15, owed: 5850, status: 'Active' },
    { name: 'Accra Career Hub', country: 'Ghana', apps: 22, enrolled: 6, rate: 10, owed: 0, status: 'Review' },
    { name: 'Colombo Pathways', country: 'Sri Lanka', apps: 9, enrolled: 2, rate: 10, owed: 650, status: 'New' }
  ];
  const enquiries = [];
  for (let i = 0; i < 14; i++) enquiries.push({ name: first[(i + 11) % 24] + ' ' + last[(i * 3 + 1) % 24], channel: pick(['WhatsApp', 'Ask admissions chat', 'Website form', 'Phone', 'Email']), interest: pick(['MBA', 'Level 7 Diploma', 'BSc top-up', 'Foundation', 'DBA', 'Level 5 Diploma']), country: countries[ri(0, 9)], when: (i < 5 ? ri(2, 59) + ' min ago' : i < 9 ? ri(1, 6) + ' h ago' : 'Yesterday'), owner: i % 4 === 0 ? 'Unassigned' : pick(['Rachel M.', 'Imran S.', 'Joy A.']), score: ri(35, 95), status: i < 4 ? 'New' : pick(['Contacted', 'Follow-up', 'Converted', 'Contacted']) });

  window.DATA = {
    real: { programmes: 93, priced: 92, stages: 5, sitemap: 107, news: 10, partners: 8, applyFields: 13, h1Home: 4, ukrlp: '10093170' },
    stages, levels, programmes, applications, students, days, months, revenue, agents, enquiries, countries
  };
})();
