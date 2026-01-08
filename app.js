const stateKey = "school-dashboard";

const defaultState = {
  role: "admin",
  auth: {
    status: "Ni aktivne prijave.",
    activeUser: null,
  },
  teacherRegistrations: [],
  studentRegistrations: [],
  attendance: [
    {
      id: "att-1",
      student: "Lana Novak",
      date: new Date().toISOString().split("T")[0],
      status: "Prisoten",
      note: "",
    },
  ],
  assignments: [
    {
      id: "task-1",
      subject: "Matematika",
      description: "Naloga 5: enačbe in neenačbe",
      group: "8.a",
      deadline: new Date().toISOString().split("T")[0],
    },
  ],
  supportLogs: [
    {
      id: "sup-1",
      student: "Vid Horvat",
      type: "Pohvala",
      description: "Odlična priprava na ustno preverjanje.",
      owner: "Ana Žagar",
    },
  ],
  students: [
    {
      id: "s1",
      name: "Lana Novak",
      className: "8.a",
      mentor: "Ana Žagar",
      contact: "lana.novak@sola.si",
    },
    {
      id: "s2",
      name: "Vid Horvat",
      className: "8.b",
      mentor: "Miha Kovač",
      contact: "vid.horvat@sola.si",
    },
  ],
  teachers: [
    {
      id: "t1",
      name: "Ana Žagar",
      area: "Slovenščina",
      room: "A-101",
      contact: "ana.zagar@sola.si",
    },
    {
      id: "t2",
      name: "Miha Kovač",
      area: "Matematika",
      room: "B-203",
      contact: "miha.kovac@sola.si",
    },
  ],
  subjects: [
    {
      id: "p1",
      name: "Matematika",
      teacher: "Miha Kovač",
      group: "8.a",
      goals: "Algebra, geometrija in reševanje problemov.",
    },
    {
      id: "p2",
      name: "Slovenščina",
      teacher: "Ana Žagar",
      group: "8.b",
      goals: "Bralno razumevanje, književnost in govorno nastopanje.",
    },
  ],
  schedule: [
    {
      id: "u1",
      day: "Ponedeljek",
      time: "08:15",
      subject: "Matematika",
      group: "8.a",
      room: "B-203",
    },
    {
      id: "u2",
      day: "Sreda",
      time: "10:00",
      subject: "Slovenščina",
      group: "8.b",
      room: "A-101",
    },
  ],
  assessments: [
    {
      id: "o1",
      student: "Lana Novak",
      subject: "Matematika",
      type: "Pisna ocena",
      score: "4",
      date: new Date().toISOString().split("T")[0],
      notes: "Samostojno reševanje nalog.",
    },
    {
      id: "o2",
      student: "Vid Horvat",
      subject: "Slovenščina",
      type: "Ustna ocena",
      score: "5",
      date: new Date().toISOString().split("T")[0],
      notes: "Odličen nastop in argumentacija.",
    },
  ],
  communications: [
    "Sestanek s starši 8.a: 15. 4. ob 17:00.",
    "Dogovorjen dodatni termin za govorilne ure v maju.",
  ],
  documents: [
    "Letni načrt ocenjevanja",
    "Predloga zapisnika o popravnem izpitu",
    "Sklep o zaključnih ocenah",
  ],
  permissions: [
    "Centralna dodelitev vlog po šoli in oddelkih.",
    "Samodejno potrditev vloge ravnatelja.",
  ],
  auditLog: [
    "12. 3. 2024: dodana zaključna ocena pri Matematiki.",
    "14. 3. 2024: potrjena registracija učitelja.",
  ],
  integrations: [
    "Sinhronizacija z MIZŠ register šol.",
    "Izvoz poročil v uradni PDF format.",
  ],
};

const elements = {
  roleButtons: document.querySelectorAll(".role-toggle .pill"),
  jumpButtons: document.querySelectorAll("[data-jump]"),
  announcements: document.getElementById("announcements"),
  quickInsights: document.getElementById("quick-insights"),
  participantsTable: document.getElementById("participants-table"),
  subjectsList: document.getElementById("subjects-list"),
  scheduleList: document.getElementById("schedule-list"),
  assessmentsList: document.getElementById("assessments-list"),
  progressList: document.getElementById("progress-list"),
  communicationList: document.getElementById("communication-list"),
  documentsList: document.getElementById("documents-list"),
  attendanceList: document.getElementById("attendance-list"),
  assignmentsList: document.getElementById("assignments-list"),
  supportList: document.getElementById("support-list"),
  permissionsList: document.getElementById("permissions-list"),
  auditList: document.getElementById("audit-list"),
  integrationList: document.getElementById("integration-list"),
  authStatus: document.getElementById("auth-status"),
  stats: {
    students: document.getElementById("stat-students"),
    teachers: document.getElementById("stat-teachers"),
    subjects: document.getElementById("stat-subjects"),
    weekly: document.getElementById("stat-weekly"),
  },
  forms: {
    login: document.getElementById("login-form"),
    teacherAuth: document.getElementById("teacher-auth-form"),
    studentAuth: document.getElementById("student-auth-form"),
    student: document.getElementById("student-form"),
    teacher: document.getElementById("teacher-form"),
    subject: document.getElementById("subject-form"),
    schedule: document.getElementById("schedule-form"),
    assessment: document.getElementById("assessment-form"),
    attendance: document.getElementById("attendance-form"),
    assignment: document.getElementById("assignment-form"),
    support: document.getElementById("support-form"),
  },
};

const getState = () => {
  const stored = localStorage.getItem(stateKey);
  if (!stored) {
    return structuredClone(defaultState);
  }
  return JSON.parse(stored);
};

const saveState = (nextState) => {
  localStorage.setItem(stateKey, JSON.stringify(nextState));
};

const state = getState();

const listToHtml = (items) =>
  items
    .map((item) => `<li>${item}</li>`)
    .join("");

const renderStats = () => {
  elements.stats.students.textContent = state.students.length;
  elements.stats.teachers.textContent = state.teachers.length;
  elements.stats.subjects.textContent = state.subjects.length;
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weeklyCount = state.assessments.filter(
    (assessment) => new Date(assessment.date) >= weekAgo,
  ).length;
  elements.stats.weekly.textContent = weeklyCount;
};

const renderAnnouncements = () => {
  const messages = [
    `Aktivna vloga: ${roleLabel(state.role)}.`,
    `Prijava: ${state.auth.activeUser ?? "brez aktivne seje"}.`,
    "Naslednji roditeljski sestanek je četrtek ob 17:00.",
    "Sistem je pripravljen za vnos zaključenih ocen.",
  ];
  elements.announcements.innerHTML = listToHtml(messages);
};

const renderQuickInsights = () => {
  const avgGrades = calculateAverages();
  const insights = [
    `Največ vnosov je pri predmetu ${mostFrequentSubject()}.`,
    `Povprečna ocena razreda 8.a: ${avgGrades["8.a"] ?? "-"}`,
    `Povprečna ocena razreda 8.b: ${avgGrades["8.b"] ?? "-"}`,
  ];
  elements.quickInsights.innerHTML = listToHtml(insights);
};

const renderParticipants = () => {
  const rows = [
    ...state.students.map((student) =>
      participantRow("Učenec", student.name, student.className, student.contact, student.mentor),
    ),
    ...state.teachers.map((teacher) =>
      participantRow("Učitelj", teacher.name, teacher.area, teacher.contact, teacher.room),
    ),
  ];
  elements.participantsTable.innerHTML = rows.join("");
};

const participantRow = (role, name, detail, contact, note) => `
  <tr>
    <td>${role}</td>
    <td>${name}</td>
    <td>${detail}</td>
    <td>${contact || "-"}</td>
    <td>${note || "-"}</td>
  </tr>
`;

const renderSubjects = () => {
  elements.subjectsList.innerHTML = state.subjects
    .map(
      (subject) => `
      <li>
        <strong>${subject.name}</strong> · ${subject.group}<br />
        <span class="muted">Učitelj: ${subject.teacher}</span><br />
        <span class="muted">Cilji: ${subject.goals || "Ni določenih ciljev."}</span>
      </li>
    `,
    )
    .join("");
};

const renderSchedule = () => {
  elements.scheduleList.innerHTML = state.schedule
    .map(
      (item) => `
      <article class="schedule-item">
        <strong>${item.day} · ${item.time}</strong>
        <span>${item.subject} (${item.group})</span>
        <span class="muted">Lokacija: ${item.room || "-"}</span>
      </article>
    `,
    )
    .join("");
};

const renderAssessments = () => {
  elements.assessmentsList.innerHTML = state.assessments
    .slice()
    .reverse()
    .map(
      (assessment) => `
      <li>
        <strong>${assessment.student}</strong> · ${assessment.subject}<br />
        <span class="muted">${assessment.type} · ${assessment.score} · ${assessment.date}</span><br />
        <span class="muted">${assessment.notes || "Brez opomb."}</span>
      </li>
    `,
    )
    .join("");
};

const renderReports = () => {
  const averages = calculateAverages();
  const reportItems = Object.entries(averages).map(
    ([group, avg]) => `Razred ${group}: povprečje ${avg}`,
  );
  elements.progressList.innerHTML = listToHtml(reportItems);
  elements.communicationList.innerHTML = listToHtml(state.communications);
  elements.documentsList.innerHTML = listToHtml(state.documents);
};

const renderAttendance = () => {
  elements.attendanceList.innerHTML = state.attendance
    .slice()
    .reverse()
    .map(
      (entry) => `
      <li>
        <strong>${entry.student}</strong> · ${entry.date}<br />
        <span class="muted">${entry.status}</span><br />
        <span class="muted">${entry.note || "Brez opomb."}</span>
      </li>
    `,
    )
    .join("");
};

const renderAssignments = () => {
  elements.assignmentsList.innerHTML = state.assignments
    .slice()
    .reverse()
    .map(
      (item) => `
      <li>
        <strong>${item.subject}</strong> · ${item.group}<br />
        <span class="muted">${item.description}</span><br />
        <span class="muted">Rok: ${item.deadline}</span>
      </li>
    `,
    )
    .join("");
};

const renderSupportLogs = () => {
  elements.supportList.innerHTML = state.supportLogs
    .slice()
    .reverse()
    .map(
      (entry) => `
      <li>
        <strong>${entry.student}</strong> · ${entry.type}<br />
        <span class="muted">${entry.description}</span><br />
        <span class="muted">Odgovorna oseba: ${entry.owner}</span>
      </li>
    `,
    )
    .join("");
};

const renderAdministration = () => {
  elements.permissionsList.innerHTML = listToHtml(state.permissions);
  elements.auditList.innerHTML = listToHtml(state.auditLog);
  elements.integrationList.innerHTML = listToHtml(state.integrations);
};

const renderAuthStatus = () => {
  const statusText = state.auth.activeUser
    ? `Prijavljen: ${state.auth.activeUser} (${roleLabel(state.role)})`
    : state.auth.status;
  elements.authStatus.querySelector("span").textContent = statusText;
};

const calculateAverages = () => {
  const gradeBuckets = {};
  const studentClass = Object.fromEntries(
    state.students.map((student) => [student.name, student.className]),
  );

  state.assessments.forEach((assessment) => {
    const score = Number.parseFloat(assessment.score);
    if (Number.isNaN(score)) {
      return;
    }
    const group = studentClass[assessment.student] ?? "neopredeljeno";
    if (!gradeBuckets[group]) {
      gradeBuckets[group] = [];
    }
    gradeBuckets[group].push(score);
  });

  return Object.fromEntries(
    Object.entries(gradeBuckets).map(([group, scores]) => {
      const avg = scores.reduce((sum, value) => sum + value, 0) / scores.length;
      return [group, avg.toFixed(2)];
    }),
  );
};

const mostFrequentSubject = () => {
  const counts = state.assessments.reduce((acc, assessment) => {
    acc[assessment.subject] = (acc[assessment.subject] || 0) + 1;
    return acc;
  }, {});
  const entries = Object.entries(counts);
  if (!entries.length) {
    return "-";
  }
  return entries.sort((a, b) => b[1] - a[1])[0][0];
};

const renderAll = () => {
  renderStats();
  renderAnnouncements();
  renderQuickInsights();
  renderParticipants();
  renderSubjects();
  renderSchedule();
  renderAssessments();
  renderAttendance();
  renderAssignments();
  renderSupportLogs();
  renderAdministration();
  renderReports();
  renderAuthStatus();
};

const roleLabel = (role) => {
  const labels = {
    admin: "Administracija",
    teacher: "Učitelj",
    student: "Učenec",
    parent: "Starš",
  };
  return labels[role] ?? role;
};

const setRole = (role) => {
  state.role = role;
  saveState(state);
  elements.roleButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.role === role);
  });
  renderAnnouncements();
};

const formHandler = (form, callback) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    callback(Object.fromEntries(data.entries()));
    form.reset();
    saveState(state);
    renderAll();
  });
};

formHandler(elements.forms.student, (data) => {
  state.students.push({
    id: `s${Date.now()}`,
    name: data.name,
    className: data.class,
    mentor: data.mentor,
    contact: data.contact,
  });
});

formHandler(elements.forms.teacher, (data) => {
  state.teachers.push({
    id: `t${Date.now()}`,
    name: data.name,
    area: data.area,
    room: data.room,
    contact: data.contact,
  });
});

formHandler(elements.forms.subject, (data) => {
  state.subjects.push({
    id: `p${Date.now()}`,
    name: data.name,
    teacher: data.teacher,
    group: data.group,
    goals: data.goals,
  });
});

formHandler(elements.forms.schedule, (data) => {
  state.schedule.push({
    id: `u${Date.now()}`,
    day: data.day,
    time: data.time,
    subject: data.subject,
    group: data.group,
    room: data.room,
  });
});

formHandler(elements.forms.assessment, (data) => {
  state.assessments.push({
    id: `o${Date.now()}`,
    student: data.student,
    subject: data.subject,
    type: data.type,
    score: data.score,
    date: data.date,
    notes: data.notes,
  });
});

formHandler(elements.forms.attendance, (data) => {
  state.attendance.push({
    id: `att-${Date.now()}`,
    student: data.student,
    date: data.date,
    status: data.status,
    note: data.note,
  });
});

formHandler(elements.forms.assignment, (data) => {
  state.assignments.push({
    id: `task-${Date.now()}`,
    subject: data.subject,
    description: data.description,
    group: data.group,
    deadline: data.deadline,
  });
});

formHandler(elements.forms.support, (data) => {
  state.supportLogs.push({
    id: `sup-${Date.now()}`,
    student: data.student,
    type: data.type,
    description: data.description,
    owner: data.owner,
  });
});

formHandler(elements.forms.login, (data) => {
  state.auth.activeUser = data.email;
  state.auth.status = "Prijava uspešna.";
  setRole(data.role);
});

formHandler(elements.forms.teacherAuth, (data) => {
  state.teacherRegistrations.push({
    id: `reg-t-${Date.now()}`,
    name: data.name,
    school: data.school,
    schoolId: data.schoolId,
    certificate: data.certificate,
  });
  state.auth.status = "Vloga učitelja je poslana v uradno potrditev.";
});

formHandler(elements.forms.studentAuth, (data) => {
  state.studentRegistrations.push({
    id: `reg-s-${Date.now()}`,
    name: data.name,
    school: data.school,
    schoolId: data.schoolId,
    contact: data.contact,
  });
  state.auth.status = "Račun je ustvarjen in čaka na šolsko potrditev.";
});

const initialize = () => {
  elements.roleButtons.forEach((button) => {
    button.addEventListener("click", () => setRole(button.dataset.role));
  });

  elements.jumpButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.jump);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  setRole(state.role);
  renderAll();
};

initialize();
