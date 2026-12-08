import crypto from 'node:crypto';
import { db, initializeSchema } from './database.js';
import { DEPARTMENTS_DATA, COMMON_CALENDAR } from './departmentsData.js';

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, key] = stored.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'));
}

export function seedDatabaseIfEmpty() {
  initializeSchema();

  const existing = db.prepare('SELECT COUNT(*) as count FROM departments').get();
  if (existing && existing.count > 0) {
    return;
  }

  console.log('[VEYRA DB] Seeding complete VEYRA University ecosystem database...');

  // 1. Seed all 17 Departments, Courses, Semesters, Subjects, and Placement Stats
  const deptIds = {};
  const insertDept = db.prepare(`
    INSERT INTO departments (
      slug, code, name, short_name, hero_image, tagline, introduction, vision,
      mission, peos, pos, learning_opportunities, duration, eligibility,
      admission_requirements, total_credits, academic_calendar, laboratories,
      student_projects, career_opportunities, department_news, placement_summary,
      is_verified_program, program_status_label
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertCourse = db.prepare(`
    INSERT INTO courses (department_id, code, title, degree_level, duration_years, intake, tuition_per_year, is_verified_offering)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertSem = db.prepare(`
    INSERT INTO semesters (department_id, semester_number, title, total_credits)
    VALUES (?, ?, ?, ?)
  `);

  const insertSub = db.prepare(`
    INSERT INTO subjects (department_id, semester_number, code, name, credits, subject_type, lab_hours, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertPlacement = db.prepare(`
    INSERT INTO placements (
      academic_year, department_id, eligible_students, students_placed,
      placement_percentage, average_package_lpa, highest_package_lpa,
      median_package_lpa, internship_offers, recruiting_companies_count, is_verified_record
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const d of DEPARTMENTS_DATA) {
    const res = insertDept.run(
      d.slug, d.code, d.name, d.shortName, d.heroImage, d.tagline, d.introduction, d.vision,
      JSON.stringify(d.mission), JSON.stringify(d.peos), JSON.stringify(d.pos),
      JSON.stringify(d.learningOpportunities), '4 Years (8 Semesters)', d.eligibility,
      d.admissionRequirements, 164, JSON.stringify(COMMON_CALENDAR),
      JSON.stringify(d.labs), JSON.stringify(d.projects), JSON.stringify(d.careers),
      JSON.stringify(d.news), JSON.stringify(d.placement), 1,
      'Prototype Demonstration Program — Subject to Institutional Verification'
    );
    const deptId = Number(res.lastInsertRowid);
    deptIds[d.slug] = deptId;

    insertCourse.run(deptId, `BTECH-${d.code}`, `B.Tech in ${d.name}`, 'B.Tech', 4, 120, 295000, 1);
    insertCourse.run(deptId, `MTECH-${d.code}`, `M.Tech in ${d.name}`, 'M.Tech', 2, 30, 210000, 1);

    for (const sem of d.semesters) {
      const credits = sem.subjects.reduce((acc, s) => acc + s.credits, 0);
      insertSem.run(deptId, sem.semester, sem.title, credits);
      for (const s of sem.subjects) {
        insertSub.run(
          deptId, sem.semester, s.code, s.name, s.credits, s.type, s.labHours,
          `Comprehensive ${s.type.toLowerCase()} module covering theoretical rigor and practical engineering outcomes in ${s.name}.`
        );
      }
    }

    insertPlacement.run(
      '2025-26 (Demo)', deptId, d.placement.eligible, d.placement.placed,
      d.placement.pct, d.placement.avg, d.placement.highest, d.placement.median,
      d.placement.internships, d.placement.companies, 0
    );
  }

  // 2. Seed Demo Users (Admin, Faculty, Student + Pending Approval Accounts)
  const insertUser = db.prepare(`
    INSERT INTO users (email, password_hash, full_name, phone, role, status, email_verified, avatar_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const adminId = Number(insertUser.run(
    'admin@veyra.edu', hashPassword('Admin@1234'), 'Dr. Raghavendra Kulkarni (Registrar)', '+91 98200 10001',
    'admin', 'approved', 1, '/images/faculty-1.jpg'
  ).lastInsertRowid);

  const facultyUserId = Number(insertUser.run(
    'faculty@veyra.edu', hashPassword('Faculty@1234'), 'Dr. Ananya Deshmukh (Demo)', '+91 98200 20001',
    'faculty', 'approved', 1, '/images/faculty-2.jpg'
  ).lastInsertRowid);

  const studentUserId = Number(insertUser.run(
    'student@veyra.edu', hashPassword('Student@1234'), 'Aarav Mehta (Demo Student)', '+91 98200 30001',
    'student', 'approved', 1, '/images/student-1.jpg'
  ).lastInsertRowid);

  const student2UserId = Number(insertUser.run(
    'priya.sharma@veyra.edu', hashPassword('Student@1234'), 'Priya Sharma (Demo Student)', '+91 98200 30002',
    'student', 'approved', 1, '/images/student-2.jpg'
  ).lastInsertRowid);

  const pendingStudentId = Number(insertUser.run(
    'rohan.verma@veyra.edu', hashPassword('Student@1234'), 'Rohan Verma (Pending Approval)', '+91 98200 30003',
    'student', 'pending_approval', 1, '/images/student-1.jpg'
  ).lastInsertRowid);

  const pendingFacultyId = Number(insertUser.run(
    'dr.kavita.nair@veyra.edu', hashPassword('Faculty@1234'), 'Dr. Kavita Nair (Pending Approval)', '+91 98200 20099',
    'faculty', 'pending_approval', 1, '/images/faculty-4.jpg'
  ).lastInsertRowid);

  // Student Profiles
  const insertStudentProfile = db.prepare(`
    INSERT INTO student_profiles (user_id, student_id, department_id, course_name, academic_year, semester, cgpa, attendance_percent, fee_status, fee_balance, scholarship_name, advisor_name)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertStudentProfile.run(studentUserId, 'VEY-2024-CSE-0142', deptIds['cse'], 'B.Tech Computer Science Engineering', '2026-27', 6, 9.24, 93.4, 'Paid', 0, 'VEYRA Chancellor Merit Scholarship (50%)', 'Dr. Vikramaditya Rao');
  insertStudentProfile.run(student2UserId, 'VEY-2024-AIML-0088', deptIds['ai-ml'], 'B.Tech Artificial Intelligence & Machine Learning', '2026-27', 6, 9.48, 95.2, 'Paid', 0, 'VEYRA AI Innovation Fellowship', 'Dr. Ananya Deshmukh');
  insertStudentProfile.run(pendingStudentId, 'VEY-2026-CYB-0301', deptIds['cybersecurity'], 'B.Tech Cybersecurity Engineering', '2026-27', 1, 0.0, 0.0, 'Pending Verification', 295000, 'None', 'Pending Assignment');

  // 3. Seed Fictional Demonstration Faculty Profiles across all 17 departments
  const facultySeed = [
    { userId: null, slug: 'dr-vikramaditya-rao', empId: 'VEY-FAC-001', name: 'Dr. Vikramaditya Rao', desig: 'Professor & Dean of Computing', dept: 'cse', photo: '/images/faculty-1.jpg', qual: 'Ph.D. Computer Science (Demo), M.Tech, B.Tech', exp: 21, spec: 'Distributed Systems & High-Performance Computing', interests: ['Distributed Consensus', 'Cloud-Native Architecture', 'Compiler Optimizations'], email: 'v.rao.demo@veyra.edu', office: 'Academic Block A, Room 402' },
    { userId: facultyUserId, slug: 'dr-ananya-deshmukh', empId: 'VEY-FAC-002', name: 'Dr. Ananya Deshmukh', desig: 'Professor & Head of AI & ML', dept: 'ai-ml', photo: '/images/faculty-2.jpg', qual: 'Ph.D. Machine Learning (Demo), M.S., B.Tech', exp: 16, spec: 'Foundation Models, Multimodal AI & Alignment', interests: ['Sparse Transformers', 'Explainable Medical AI', 'AI Safety & Robustness'], email: 'faculty@veyra.edu', office: 'Innovation Tower, Room 510' },
    { userId: null, slug: 'dr-kenji-takahashi', empId: 'VEY-FAC-003', name: 'Dr. Kenji Takahashi', desig: 'Professor of Robotics & Autonomy', dept: 'robotics-automation', photo: '/images/faculty-3.jpg', qual: 'Ph.D. Robotics & Autonomous Systems (Demo)', exp: 18, spec: 'Autonomous Navigation, SLAM & Human-Robot Interaction', interests: ['Legged Locomotion', 'Swarm Drones', 'Embodied AI'], email: 'k.takahashi.demo@veyra.edu', office: 'Robotics Arena Wing, Room 204' },
    { userId: null, slug: 'dr-meera-krishnamurthy', empId: 'VEY-FAC-004', name: 'Dr. Meera Krishnamurthy', desig: 'Associate Professor & Head of Cybersecurity', dept: 'cybersecurity', photo: '/images/faculty-4.jpg', qual: 'Ph.D. Cryptography & Network Security (Demo)', exp: 13, spec: 'Post-Quantum Cryptography & Zero-Trust Cloud Security', interests: ['Lattice Cryptography', 'eBPF Kernel Defense', 'Hardware Security'], email: 'm.krishnamurthy.demo@veyra.edu', office: 'Cyber Range Wing, Room 308' },
    { userId: null, slug: 'dr-siddharth-malhotra', empId: 'VEY-FAC-005', name: 'Dr. Siddharth Malhotra', desig: 'Professor of Data Science', dept: 'ai-ds', photo: '/images/faculty-1.jpg', qual: 'Ph.D. Statistical Learning & Big Data (Demo)', exp: 15, spec: 'Causal Inference & Large-Scale Streaming Analytics', interests: ['Causal ML', 'Lakehouse Systems', 'Climate Forecasting'], email: 's.malhotra.demo@veyra.edu', office: 'Innovation Tower, Room 412' },
    { userId: null, slug: 'dr-priyanka-chatterjee', empId: 'VEY-FAC-006', name: 'Dr. Priyanka Chatterjee', desig: 'Associate Professor of Information Technology', dept: 'it', photo: '/images/faculty-2.jpg', qual: 'Ph.D. Information Systems & Cloud Computing (Demo)', exp: 12, spec: 'Enterprise Cloud Architecture & Human-Computer Interaction', interests: ['Site Reliability Engineering', 'Accessible UX', 'SaaS Platforms'], email: 'p.chatterjee.demo@veyra.edu', office: 'Academic Block B, Room 215' },
    { userId: null, slug: 'dr-arjun-patel', empId: 'VEY-FAC-007', name: 'Dr. Arjun Patel', desig: 'Associate Professor of Software Engineering', dept: 'software-engineering', photo: '/images/faculty-3.jpg', qual: 'Ph.D. Software Engineering (Demo)', exp: 11, spec: 'Formal Verification & Developer Productivity Tooling', interests: ['Static Analysis', 'Automated Testing', 'AI Code Generation'], email: 'a.patel.demo@veyra.edu', office: 'Academic Block A, Room 318' },
    { userId: null, slug: 'dr-devika-nair', empId: 'VEY-FAC-008', name: 'Dr. Devika Nair', desig: 'Professor & Head of ECE', dept: 'ece', photo: '/images/faculty-4.jpg', qual: 'Ph.D. Microelectronics & VLSI (Demo)', exp: 17, spec: 'Low-Power CMOS VLSI & 6G RF Front-Ends', interests: ['RISC-V Accelerators', 'Silicon Photonics', '5G/6G MIMO'], email: 'd.nair.demo@veyra.edu', office: 'Semiconductor Wing, Room 110' },
    { userId: null, slug: 'dr-rajeshwar-iyer', empId: 'VEY-FAC-009', name: 'Dr. Rajeshwar Iyer', desig: 'Professor of Electrical Engineering', dept: 'ee', photo: '/images/faculty-1.jpg', qual: 'Ph.D. Power Electronics & Smart Grids (Demo)', exp: 19, spec: 'EV Powertrains, Wide-Bandgap Inverters & Microgrids', interests: ['SiC/GaN Drives', 'Battery Management', 'Renewable Grid Stability'], email: 'r.iyer.demo@veyra.edu', office: 'Energy Block, Room 201' },
    { userId: null, slug: 'dr-harish-bhatnagar', empId: 'VEY-FAC-010', name: 'Dr. Harish Bhatnagar', desig: 'Professor of Mechanical Engineering', dept: 'me', photo: '/images/faculty-3.jpg', qual: 'Ph.D. Thermal-Fluid & Additive Manufacturing (Demo)', exp: 20, spec: 'Metal Additive Manufacturing & Digital Twin CFD', interests: ['Topology Optimization', 'EV Thermal Management', 'Industry 4.0'], email: 'h.bhatnagar.demo@veyra.edu', office: 'Precision Engineering Wing, Room 105' },
    { userId: null, slug: 'dr-sunita-menon', empId: 'VEY-FAC-011', name: 'Dr. Sunita Menon', desig: 'Professor & Head of Civil Engineering', dept: 'ce', photo: '/images/faculty-2.jpg', qual: 'Ph.D. Structural & Earthquake Engineering (Demo)', exp: 16, spec: 'Seismic-Resilient Megastructures & 5D BIM', interests: ['Bio-Concrete', 'Smart City Digital Twins', 'Bridge Dynamics'], email: 's.menon.demo@veyra.edu', office: 'Infrastructure Block, Room 302' },
    { userId: null, slug: 'dr-nikhil-joshi', empId: 'VEY-FAC-012', name: 'Dr. Nikhil Joshi', desig: 'Associate Professor of Mechatronics', dept: 'mechatronics', photo: '/images/faculty-3.jpg', qual: 'Ph.D. Electro-Mechanical Systems (Demo)', exp: 12, spec: 'Precision Actuation, MEMS & Automotive ADAS', interests: ['Rehabilitation Exosuits', 'HIL Testing', 'Smart Instrumentation'], email: 'n.joshi.demo@veyra.edu', office: 'Robotics Arena Wing, Room 114' },
    { userId: null, slug: 'dr-aishwarya-sen', empId: 'VEY-FAC-013', name: 'Dr. Aishwarya Sen', desig: 'Professor & Head of Aerospace Engineering', dept: 'aerospace', photo: '/images/faculty-4.jpg', qual: 'Ph.D. Aerodynamics & Space Propulsion (Demo)', exp: 15, spec: 'Supersonic Flow, CubeSat Mission Design & Electric Aviation', interests: ['Autonomous VTOL UAVs', 'Composite Airframes', 'Orbital GNC'], email: 'a.sen.demo@veyra.edu', office: 'Aerospace Hangar, Room 208' },
    { userId: null, slug: 'dr-rohit-kapoor', empId: 'VEY-FAC-014', name: 'Dr. Rohit Kapoor', desig: 'Associate Professor of Biomedical Engineering', dept: 'biomedical', photo: '/images/faculty-1.jpg', qual: 'Ph.D. Neural Engineering & Medical Devices (Demo)', exp: 13, spec: 'Brain-Computer Interfaces & Point-of-Care Biosensors', interests: ['Wearable Diagnostics', 'Medical Imaging AI', 'ISO 13485 MedTech'], email: 'r.kapoor.demo@veyra.edu', office: 'Bio-Innovation Center, Room 305' },
    { userId: null, slug: 'dr-madhuri-kulkarni', empId: 'VEY-FAC-015', name: 'Dr. Madhuri Kulkarni', desig: 'Professor of Chemical Engineering', dept: 'chemical', photo: '/images/faculty-2.jpg', qual: 'Ph.D. Reaction Engineering & Clean Fuels (Demo)', exp: 17, spec: 'Green Hydrogen Catalysis & Solid-State Battery Materials', interests: ['Direct Air Carbon Capture', 'Process Intensification', 'Polymer Recycling'], email: 'm.kulkarni.demo@veyra.edu', office: 'Process Sciences Block, Room 212' },
    { userId: null, slug: 'dr-vivek-subramanian', empId: 'VEY-FAC-016', name: 'Dr. Vivek Subramanian', desig: 'Associate Professor of Environmental Engineering', dept: 'environmental', photo: '/images/faculty-1.jpg', qual: 'Ph.D. Water Systems & Climate Engineering (Demo)', exp: 11, spec: 'Circular Water Recovery & Urban Climate Analytics', interests: ['Membrane Desalination', 'IoT AQI Sensing', 'Net-Zero Lifecycle Audits'], email: 'v.subramanian.demo@veyra.edu', office: 'Sustainability Wing, Room 108' },
    { userId: null, slug: 'dr-tara-venkatesh', empId: 'VEY-FAC-017', name: 'Dr. Tara Venkatesh', desig: 'Professor & Head of Biotechnology', dept: 'biotechnology', photo: '/images/faculty-4.jpg', qual: 'Ph.D. Synthetic Biology & Bioinformatics (Demo)', exp: 14, spec: 'CRISPR Engineering & AI Protein Design', interests: ['Plastic-Degrading Enzymes', 'Computational Drug Discovery', 'Bioreactor Scale-Up'], email: 't.venkatesh.demo@veyra.edu', office: 'Bio-Innovation Center, Room 401' }
  ];

  const insertFac = db.prepare(`
    INSERT INTO faculty_profiles (
      user_id, slug, employee_id, full_name, designation, department_id, photo_url,
      qualifications, experience_years, specialisation, research_interests, publications,
      patents, projects, subjects_taught, achievements, biography, public_email,
      office_location, intro_video_title, research_video_title, is_demo_profile
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);

  const insertPub = db.prepare(`
    INSERT INTO publications (faculty_id, department_id, title, journal, year, doi)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const f of facultySeed) {
    const pubs = [
      { title: `Advances in ${f.spec}: Scalable Architectures & Empirical Benchmarks`, journal: 'IEEE Transactions on Engineering Systems (Demo Citation)', year: 2025, doi: `10.1109/veyra.2025.${f.empId.slice(-3)}` },
      { title: `Next-Generation Frameworks for ${f.interests[0]} in Industry 5.0`, journal: 'International Journal of Applied Technology (Demo Citation)', year: 2024, doi: `10.1016/veyra.2024.${f.empId.slice(-3)}` }
    ];
    const patents = [
      `System and Method for Automated Optimization in ${f.interests[0]} (Demo Patent Filing #IN2025-${f.empId.slice(-3)})`
    ];
    const projects = [
      `VEYRA Center of Excellence Initiative on ${f.interests[0]} (Funded Demo Grant)`,
      `Industry-Academia Collaborative Testbed for ${f.interests[1] || f.spec}`
    ];
    const subjects = [
      `Advanced ${f.spec.split('&')[0].trim()}`,
      `Research Methodology & Capstone Supervision`,
      `Core Undergraduate Foundation Studio`
    ];
    const achievements = [
      'VEYRA Distinguished Teaching Excellence Award (Demo)',
      'Keynote Speaker at Global Engineering Futures Summit (Demo)',
      `Mentored 40+ Undergraduate & Doctoral Research Scholars`
    ];
    const bio = `${f.name} is a fictional demonstration faculty profile at VEYRA University of Engineering & Technology serving as ${f.desig}. With ${f.exp} years of academic and research leadership in ${f.spec}, their work bridges rigorous theoretical foundations with real-world laboratory translation and student mentorship.`;

    const res = insertFac.run(
      f.userId, f.slug, f.empId, f.name, f.desig, deptIds[f.dept], f.photo,
      f.qual, f.exp, f.spec, JSON.stringify(f.interests), JSON.stringify(pubs),
      JSON.stringify(patents), JSON.stringify(projects), JSON.stringify(subjects),
      JSON.stringify(achievements), bio, f.email, f.office,
      `Meet ${f.name} — Academic Vision & Department Overview`,
      `Research Spotlight: ${f.interests[0]} at VEYRA Labs`
    );

    const facId = Number(res.lastInsertRowid);
    for (const p of pubs) {
      insertPub.run(facId, deptIds[f.dept], p.title, p.journal, p.year, p.doi);
    }
  }

  // 4. Seed Fictional Demonstration Companies (Clearly Labeled as Examples)
  const companiesSeed = [
    { slug: 'aurelia-cloud-systems', name: 'Aurelia Cloud Systems (Demo Example)', logo: 'AURELIA', industry: 'Cloud & Distributed AI', website: 'https://example.com/aurelia', intro: 'Fictional demonstration enterprise specializing in hyperscale cloud infrastructure, distributed databases, and enterprise AI tooling.', careers: 'Hires SDE-1, Cloud Infrastructure Engineers, ML Platform Engineers, and Security Architects across campus drives.', depts: ['cse', 'ai-ml', 'ai-ds', 'cybersecurity', 'it', 'software-engineering'], avg: 22.5, highest: 45.0, internship: '8-week Summer Engineering Residency with ₹1,10,000/month stipend (illustrative demo).' },
    { slug: 'quantumforge-labs', name: 'QuantumForge AI Labs (Demo Example)', logo: 'QFORGE', industry: 'Artificial Intelligence & Research', website: 'https://example.com/quantumforge', intro: 'Fictional demonstration applied AI research lab building multimodal reasoning systems and edge neural accelerators.', careers: 'Offers Research Engineer, Deep Learning Scientist, and MLOps roles for graduating B.Tech & M.Tech cohorts.', depts: ['ai-ml', 'ai-ds', 'cse', 'ece', 'robotics-automation'], avg: 24.0, highest: 44.0, internship: '6-month Research Fellowship for Semester 8 students (illustrative demo).' },
    { slug: 'shieldcore-cyber', name: 'ShieldCore Cyber Defense (Demo Example)', logo: 'SHIELDCORE', industry: 'Cybersecurity & Zero-Trust', website: 'https://example.com/shieldcore', intro: 'Fictional demonstration cybersecurity firm protecting global financial and cloud-native infrastructure.', careers: 'Recruits Security Engineers, Threat Intelligence Analysts, Cloud AppSec Specialists, and Cryptographers.', depts: ['cybersecurity', 'cse', 'it', 'software-engineering'], avg: 18.5, highest: 42.0, internship: 'SOC & Red-Team Summer Internship Program (illustrative demo).' },
    { slug: 'veridian-semiconductors', name: 'Veridian Semiconductors (Demo Example)', logo: 'VERIDIAN', industry: 'Semiconductors & VLSI Silicon', website: 'https://example.com/veridian', intro: 'Fictional demonstration fabless semiconductor leader designing AI accelerators, 6G RF chips, and RISC-V SoCs.', careers: 'Hires RTL Design Engineers, Physical Design Specialists, Verification Engineers, and Embedded Firmware Leads.', depts: ['ece', 'ee', 'cse', 'mechatronics'], avg: 17.2, highest: 36.0, internship: 'Silicon Verification & FPGA Prototyping Internship (illustrative demo).' },
    { slug: 'aerovanguard-dynamics', name: 'AeroVanguard Dynamics (Demo Example)', logo: 'AEROVAN', industry: 'Aerospace, Robotics & Mobility', website: 'https://example.com/aerovanguard', intro: 'Fictional demonstration aerospace and autonomous robotics company engineering electric VTOL aircraft and industrial quadrupeds.', careers: 'Recruits Aerodynamics, GNC, Robotics Software, Mechatronics, and Mechanical Design Engineers.', depts: ['aerospace', 'robotics-automation', 'mechatronics', 'me', 'ee'], avg: 15.8, highest: 34.0, internship: 'Flight Systems & Autonomy Lab Internship (illustrative demo).' },
    { slug: 'nexagrid-energy', name: 'NexaGrid Clean Energy (Demo Example)', logo: 'NEXAGRID', industry: 'Clean Energy & Smart Infrastructure', website: 'https://example.com/nexagrid', intro: 'Fictional demonstration clean-tech enterprise developing smart microgrids, EV charging networks, and green hydrogen plants.', careers: 'Hires Power Systems Engineers, Chemical Process Engineers, Environmental Analysts, and Civil BIM Specialists.', depts: ['ee', 'chemical', 'environmental', 'ce', 'me'], avg: 12.6, highest: 28.0, internship: 'Smart Grid & Sustainability Field Internship (illustrative demo).' },
    { slug: 'bionova-therapeutics', name: 'BioNova MedTech & Genomics (Demo Example)', logo: 'BIONOVA', industry: 'Biotechnology & Healthcare AI', website: 'https://example.com/bionova', intro: 'Fictional demonstration life-sciences innovator combining wearable diagnostics, AI pathology, and synthetic biology.', careers: 'Recruits Biomedical Device Engineers, Bioinformatics Scientists, Bioprocess Engineers, and Healthcare ML Engineers.', depts: ['biomedical', 'biotechnology', 'ai-ml', 'ai-ds', 'chemical'], avg: 13.2, highest: 27.0, internship: 'Clinical MedTech & Computational Genomics Internship (illustrative demo).' },
    { slug: 'stratos-fintech', name: 'Stratos Quantitative FinTech (Demo Example)', logo: 'STRATOS', industry: 'Financial Technology & Quant', website: 'https://example.com/stratos', intro: 'Fictional demonstration global financial engineering platform building low-latency trading and risk analytics systems.', careers: 'Recruits Software Engineers, Data Scientists, Quantitative Developers, and Site Reliability Engineers.', depts: ['cse', 'ai-ds', 'software-engineering', 'it', 'ai-ml'], avg: 20.5, highest: 43.0, internship: 'Quant Engineering & Data Platform Summer Internship (illustrative demo).' }
  ];

  const insertComp = db.prepare(`
    INSERT INTO companies (slug, name, logo_text, industry, website_url, introduction, careers_info, departments_recruited, recruitment_history, internship_info, avg_package_lpa, highest_package_lpa, is_demo_company)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);

  const companyIds = {};
  for (const c of companiesSeed) {
    const history = [
      { year: '2025-26 (Demo)', offers: 24, avgLpa: c.avg, roles: ['Engineer I', 'Research Associate'] },
      { year: '2024-25 (Demo)', offers: 19, avgLpa: Number((c.avg - 1.2).toFixed(1)), roles: ['Graduate Engineer', 'Analyst'] }
    ];
    const res = insertComp.run(
      c.slug, c.name, c.logo, c.industry, c.website, c.intro, c.careers,
      JSON.stringify(c.depts), JSON.stringify(history), c.internship, c.avg, c.highest
    );
    companyIds[c.slug] = Number(res.lastInsertRowid);
  }

  // 5. Seed Internships
  const insertIntern = db.prepare(`
    INSERT INTO internships (company_id, department_id, title, stipend, duration, location, eligibility, deadline, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open')
  `);
  insertIntern.run(companyIds['aurelia-cloud-systems'], deptIds['cse'], 'Distributed Systems Summer Intern (Demo)', '₹95,000 / month', '8 Weeks', 'Bengaluru / Hybrid', 'B.Tech Sem 6, CGPA >= 8.0', '2026-05-30');
  insertIntern.run(companyIds['quantumforge-labs'], deptIds['ai-ml'], 'Multimodal LLM Research Intern (Demo)', '₹1,10,000 / month', '12 Weeks', 'Hyderabad / Remote', 'B.Tech / M.Tech AI & ML, Python/PyTorch', '2026-06-10');
  insertIntern.run(companyIds['shieldcore-cyber'], deptIds['cybersecurity'], 'Cloud Security & Red-Team Intern (Demo)', '₹80,000 / month', '8 Weeks', 'Pune / Hybrid', 'B.Tech Cybersecurity / CSE Sem 6', '2026-06-05');
  insertIntern.run(companyIds['aerovanguard-dynamics'], deptIds['robotics-automation'], 'ROS2 Autonomy & Perception Intern (Demo)', '₹75,000 / month', '10 Weeks', 'Bengaluru (On-site)', 'Robotics / Aerospace / Mechatronics Sem 6', '2026-06-15');
  insertIntern.run(companyIds['veridian-semiconductors'], deptIds['ece'], 'VLSI RTL Verification Intern (Demo)', '₹85,000 / month', '12 Weeks', 'Noida / Bengaluru', 'ECE / EE Sem 6, SystemVerilog', '2026-06-12');
  insertIntern.run(companyIds['bionova-therapeutics'], deptIds['biomedical'], 'Wearable Biosensor R&D Intern (Demo)', '₹65,000 / month', '8 Weeks', 'Mumbai / Hybrid', 'Biomedical / Biotechnology Sem 6', '2026-06-20');

  // 6. Seed Student Academic Records (Attendance, Assignments, Results, Study Materials)
  const insertAtt = db.prepare(`INSERT INTO attendance (student_user_id, subject_code, subject_name, date, status, marked_by) VALUES (?, ?, ?, ?, ?, ?)`);
  const attEntries = [
    ['CSE306', 'Cloud-Native Architecture & DevOps', '2026-04-14', 'present'],
    ['CSE307', 'High-Performance Parallel Computing', '2026-04-14', 'present'],
    ['CSE308', 'Machine Learning Engineering', '2026-04-15', 'present'],
    ['CSE309', 'Advanced Database Internals & NoSQL', '2026-04-16', 'late'],
    ['CSE306', 'Cloud-Native Architecture & DevOps', '2026-04-17', 'present'],
    ['CSE307', 'High-Performance Parallel Computing', '2026-04-18', 'absent'],
    ['CSE308', 'Machine Learning Engineering', '2026-04-20', 'present']
  ];
  for (const [sc, sn, dt, st] of attEntries) {
    insertAtt.run(studentUserId, sc, sn, dt, st, facultyUserId);
  }

  const insertAssign = db.prepare(`INSERT INTO assignments (department_id, semester, subject_code, title, description, due_date, max_marks, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  insertAssign.run(deptIds['cse'], 6, 'CSE306', 'Kubernetes Multi-Region Failover Lab', 'Deploy a 3-node stateful service with automated health checks and Chaos Mesh latency injection.', '2026-05-05', 100, facultyUserId);
  insertAssign.run(deptIds['cse'], 6, 'CSE307', 'CUDA Matrix Multiplication Optimization', 'Implement tiled shared-memory GEMM and benchmark against cuBLAS across matrix dimensions.', '2026-05-10', 100, facultyUserId);
  insertAssign.run(deptIds['ai-ml'], 6, 'AIML306', 'LoRA Fine-Tuning & Quantization Benchmark', 'Fine-tune a 7B parameter model with 4-bit QLoRA and report perplexity vs latency trade-offs.', '2026-05-08', 100, facultyUserId);

  const insertRes = db.prepare(`INSERT INTO results (student_user_id, semester, subject_code, subject_name, credits, grade, grade_points, marks_obtained, max_marks) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  insertRes.run(studentUserId, 5, 'CSE301', 'Compiler Design & Language Runtimes', 4, 'A+', 10.0, 94, 100);
  insertRes.run(studentUserId, 5, 'CSE302', 'Distributed Systems & Microservices', 4, 'A+', 10.0, 92, 100);
  insertRes.run(studentUserId, 5, 'CSE303', 'Foundations of Artificial Intelligence', 4, 'A', 9.0, 88, 100);
  insertRes.run(studentUserId, 5, 'CSE304', 'Information & Network Security', 4, 'A', 9.0, 86, 100);
  insertRes.run(studentUserId, 5, 'CSE305', 'Full-Stack Web & Cloud Studio', 4, 'A+', 10.0, 96, 100);

  const insertMat = db.prepare(`INSERT INTO study_materials (department_id, semester, subject_code, title, resource_type, file_url, uploaded_by) VALUES (?, ?, ?, ?, ?, ?, ?)`);
  insertMat.run(deptIds['cse'], 6, 'CSE306', 'Week 1–6: Kubernetes Scheduling & Service Mesh Architecture', 'Lecture Slides (PDF)', '/api/syllabus/cse', facultyUserId);
  insertMat.run(deptIds['cse'], 6, 'CSE307', 'GPU Memory Coalescing & Warp Divergence Lab Guide', 'Lab Manual', '/api/syllabus/cse', facultyUserId);
  insertMat.run(deptIds['ai-ml'], 6, 'AIML306', 'Attention Mechanisms & FlashAttention Implementation Notes', 'Research Notes', '/api/syllabus/ai-ml', facultyUserId);

  // 7. Seed Research Projects
  const insertResearch = db.prepare(`INSERT INTO research_projects (slug, title, domain, department_id, lead_faculty, funding_agency, grant_amount, summary, image_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  insertResearch.run('autonomous-embodied-robotics', 'Autonomous Embodied AI & Quadruped Navigation', 'AI & Robotics', deptIds['robotics-automation'], 'Dr. Kenji Takahashi', 'VEYRA Innovation Fund (Demo)', '₹2.4 Crore', 'Developing multimodal vision-language-action policies enabling legged robots to navigate unstructured industrial environments safely.', '/images/research-ai.jpg', 'Ongoing');
  insertResearch.run('post-quantum-cloud-mesh', 'Post-Quantum Cryptographic Cloud Mesh', 'Cybersecurity', deptIds['cybersecurity'], 'Dr. Meera Krishnamurthy', 'National Cyber Research Board (Demo)', '₹1.8 Crore', 'Zero-overhead lattice-based TLS and eBPF kernel telemetry protecting distributed cloud workloads against quantum adversaries.', '/images/lab-ai-robotics.jpg', 'Ongoing');
  insertResearch.run('quantum-error-mitigation', 'Hybrid Quantum-Classical Optimization Algorithms', 'Quantum Computing', deptIds['cse'], 'Dr. Vikramaditya Rao', 'DeepTech Quantum Initiative (Demo)', '₹3.1 Crore', 'Noise-resilient variational quantum circuits for logistics, portfolio optimization, and molecular simulation.', '/images/research-ai.jpg', 'Ongoing');
  insertResearch.run('solid-state-microgrids', 'AI-Stabilized Solid-State Renewable Microgrids', 'Renewable Energy', deptIds['ee'], 'Dr. Rajeshwar Iyer', 'Clean Energy Consortium (Demo)', '₹2.0 Crore', 'Wide-bandgap SiC smart inverters paired with reinforcement learning for 100% renewable campus power resilience.', '/images/campus-aerial.jpg', 'Ongoing');
  insertResearch.run('smart-campus-iot-twin', 'Cognitive IoT & Urban Digital Twin Fabric', 'IoT & Smart Systems', deptIds['ece'], 'Dr. Devika Nair', 'Smart Infrastructure Mission (Demo)', '₹1.5 Crore', 'Ultra-low-power RISC-V edge nodes streaming real-time structural, air-quality, and energy telemetry across smart cities.', '/images/lab-engineering.jpg', 'Ongoing');

  // 8. Seed Notices & Events
  const insertNotice = db.prepare(`INSERT INTO notices (title, category, audience, department_id, content, published_by) VALUES (?, ?, ?, ?, ?, ?)`);
  insertNotice.run('Admissions 2026–27 Phase II Counseling Schedule Released', 'Admissions', 'all', null, 'Shortlisted candidates for B.Tech and M.Tech 2026–27 intake can now view branch allotment and document verification dates through the Admissions Office.', adminId);
  insertNotice.run('End-Semester Laboratory & Capstone Jury Timetable (Even Sem 2026)', 'Examinations', 'student', deptIds['cse'], 'All 6th and 8th semester students must submit final Git repositories and project reports 48 hours prior to their scheduled lab jury.', facultyUserId);
  insertNotice.run('Faculty Research Grant Call — VEYRA Interdisciplinary Seed Fund', 'Research', 'faculty', null, 'Proposals for interdisciplinary labs combining AI, Clean Energy, and Bio-Engineering are invited by 30 May 2026.', adminId);
  insertNotice.run('Pre-Placement Talk: Aurelia Cloud Systems & QuantumForge Labs (Demo)', 'Placements', 'student', null, 'Eligible final and pre-final year students must register via the Placement Portal before Friday 5:00 PM.', adminId);

  const insertEvent = db.prepare(`INSERT INTO events (slug, title, category, event_date, venue, department_id, image_url, summary, details) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  insertEvent.run('techfest-2026', 'TechFest 2026 Begins at VEYRA University', 'Technical Festival', '24 Apr 2026', 'VEYRA Grand Auditorium & Innovation Plaza', deptIds['cse'], '/images/campus-hero.jpg', 'Three days of global hackathons, autonomous robotics combat, AI keynote talks, and startup pitch showcases.', 'TechFest 2026 brings together 4,500+ engineering innovators, 60+ technical workshops, and ₹25 Lakhs in prototype grants across all 17 engineering departments.');
  insertEvent.run('admissions-open-2026-27', 'Admissions 2026–27 Now Open Across 17 Branches', 'Admissions', '20 Apr 2026', 'VEYRA Campus & Online Portal', null, '/images/campus-aerial.jpg', 'Applications are open for B.Tech, M.Tech, and Ph.D. programs with merit scholarships up to 100% tuition.', 'Prospective students can apply online, book a virtual or in-person campus tour, and attend live department Q&A sessions with faculty deans.');
  insertEvent.run('convocation-2026-highlights', 'Annual Convocation Ceremony Highlights', 'Convocation', '15 Apr 2026', 'Chancellor Amphitheatre', null, '/images/campus-library.jpg', 'Celebrating the graduating class of 2026 with gold medals, research honors, and global alumni keynotes.', 'Over 1,400 engineering graduates received their degrees alongside special awards for patent filings, open-source impact, and community engineering.');

  // 9. Seed Student Interviews (Beyond The Classroom)
  const insertInterview = db.prepare(`INSERT INTO interviews (slug, student_name, branch, year_label, quote, full_story, thumbnail_url, video_url, duration, highlights, is_demo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`);
  insertInterview.run(
    'aarav-mehta-cse', 'Aarav Mehta', 'Computer Science Engineering', 'CSE, 3rd Year',
    'VEYRA has given me the perfect platform to grow, innovate and dream bigger.',
    'Joining VEYRA University transformed how I approach engineering. In my second year, faculty mentors invited me into the Distributed Systems Lab where our team built a Rust-based graph engine and presented it at TechFest. Between 24/7 GPU labs, industry hackathons, and close faculty guidance, VEYRA feels less like a traditional college and more like a global innovation studio. (Illustrative demonstration student story.)',
    '/images/student-1.jpg', '', '2:45',
    JSON.stringify(['Built VeyraMesh Distributed Graph Engine', 'Winner — National CodeForge Hackathon', 'Summer Systems Intern (Demo)'])
  );
  insertInterview.run(
    'priya-sharma-aiml', 'Priya Sharma', 'Artificial Intelligence & Machine Learning', 'AI & ML, 3rd Year',
    'Working directly on multi-GPU clusters with world-class AI researchers turned my curiosity into published research.',
    'At VEYRA, undergraduate research starts early. By Semester 4, I was co-authoring a paper on explainable medical vision transformers with Dr. Ananya Deshmukh. The collaborative culture between AI, Biomedical, and Robotics students makes every project genuinely multidisciplinary. (Illustrative demonstration student story.)',
    '/images/student-2.jpg', '', '3:12',
    JSON.stringify(['Co-authored Vision Transformer Paper', 'VEYRA AI Innovation Fellow', 'Lead Organizer — Women in Engineering Summit'])
  );
  insertInterview.run(
    'kabir-malik-robotics', 'Kabir Malik', 'Robotics & Automation', 'Robotics, 4th Year',
    'From CAD sketches to testing autonomous quadrupeds in the Robotics Arena — we build real machines here.',
    'The Robotics Arena at VEYRA gives students access to industrial 6-DOF cobots, LiDAR rigs, and motion capture systems that are usually reserved for doctoral labs. My capstone team engineered an autonomous inspection robot that earned a pre-placement offer. (Illustrative demonstration student story.)',
    '/images/student-1.jpg', '', '2:58',
    JSON.stringify(['Captain — VEYRA Autonomous Robotics Team', '2 Prototype Patents Filed (Demo)', 'Capstone Gold Medalist Nominee'])
  );
  insertInterview.run(
    'anika-rao-aerospace', 'Anika Rao', 'Aerospace Engineering', 'Aerospace, 4th Year',
    'Testing our CubeSat attitude controller and flying autonomous VTOL drones made aerospace come alive.',
    'Our aerospace faculty push us to move beyond equations into wind-tunnel validation and flight testing. Leading the VeyraSat-1 CubeSat subsystem taught me systems engineering, composite fabrication, and mission teamwork at an industry level. (Illustrative demonstration student story.)',
    '/images/student-2.jpg', '', '3:05',
    JSON.stringify(['Lead Engineer — VeyraSat-1 CubeSat Bus', 'Wind Tunnel Research Assistant', 'National UAV Autonomy Finalist'])
  );

  // 10. Seed Campus Videos & Gallery
  const insertVideo = db.prepare(`INSERT INTO videos (slug, title, category, thumbnail_url, video_url, duration, description) VALUES (?, ?, ?, ?, ?, ?, ?)`);
  insertVideo.run('campus-anthem-film', 'VEYRA University — Engineering Tomorrow (Official Campus Film)', 'Campus Tour', '/images/campus-hero.jpg', '', '3:20', 'A cinematic twilight-to-dawn journey through VEYRA University’s architectural blocks, supercomputing labs, library atrium, and innovation plaza.');
  insertVideo.run('virtual-tour-overview', '360° Interactive Campus Walkthrough', 'Virtual Tour', '/images/campus-aerial.jpg', '', '4:15', 'Aerial and interior exploration of Academic Blocks, Central Library, Luxury Hostels, Sports Complex, and Innovation Centre.');
  insertVideo.run('ai-robotics-lab-showcase', 'Inside the AI, Supercomputing & Robotics Arena', 'Laboratories', '/images/lab-ai-robotics.jpg', '', '2:50', 'Meet the engineers and explore the articulated cobots, GPU clusters, and autonomous perception testbeds.');

  const insertGallery = db.prepare(`INSERT INTO gallery (title, category, image_url, caption) VALUES (?, ?, ?, ?)`);
  insertGallery.run('Flagship Engineering Pavilion at Twilight', 'Architecture', '/images/campus-hero.jpg', 'The iconic black-steel and warm-gold glass facade of VEYRA University.');
  insertGallery.run('Panoramic Campus Masterplan', 'Campus Aerial', '/images/campus-aerial.jpg', '120-acre green sustainable campus with central circular Innovation Hub.');
  insertGallery.run('Central Library & Knowledge Atrium', 'Library', '/images/campus-library.jpg', '24/7 digital & architectural library with collaborative glass study pods.');
  insertGallery.run('AI & Robotics Supercomputing Lab', 'Laboratories', '/images/lab-ai-robotics.jpg', 'Articulated robotics workcells and high-density GPU compute clusters.');
  insertGallery.run('Aerospace & Electronics Precision Lab', 'Laboratories', '/images/lab-engineering.jpg', 'Wind-tunnel, turbine instrumentation, and semiconductor cleanroom bays.');
  insertGallery.run('Embodied AI Research Center', 'Research', '/images/research-ai.jpg', 'Interdisciplinary hub for humanoid robotics and neural intelligence.');

  // 11. Seed Sample Admission Application & Audit Log
  db.prepare(`
    INSERT INTO admission_applications (application_number, full_name, email, phone, department_id, program_level, previous_score, entrance_exam, statement_of_purpose, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run('VEY-ADM-2026-1001', 'Ishaan Deshpande (Demo)', 'ishaan.d@example.com', '+91 98111 45001', deptIds['ai-ml'], 'B.Tech', '96.4% (PCM)', 'JEE Main 98.7 Percentile', 'Passionate about foundational AI research and robotics systems.', 'shortlisted');

  db.prepare(`
    INSERT INTO audit_logs (actor_user_id, actor_email, action, target_type, target_id, details)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(adminId, 'admin@veyra.edu', 'SYSTEM_SEED_INITIALIZED', 'database', 'all', JSON.stringify({ departments: 17, faculty: 17, companies: 8 }));

  console.log('[VEYRA DB] Seeding completed successfully.');
}

// Allow running directly via `npm run seed`
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seedDatabaseIfEmpty();
}
