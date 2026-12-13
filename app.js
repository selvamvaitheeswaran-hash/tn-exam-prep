alert("JavaScript is working!");
const exams = [
  {
    en: "TNPSC Group 1",
    ta: "TNPSC குரூப் 1",
    descEn: "Civil Services",
    descTa: "குடிமைப் பணிகள்"
  },
  {
    en: "TNPSC Group 2 / 2A",
    ta: "TNPSC குரூப் 2 / 2A",
    descEn: "Combined Civil Services",
    descTa: "ஒருங்கிணைந்த குடிமைப் பணிகள்"
  },
  {
    en: "TNPSC Group 4",
    ta: "TNPSC குரூப் 4",
    descEn: "Combined Services",
    descTa: "தொகுதி 4 பணிகள்"
  },
  {
    en: "TNUSRB Police",
    ta: "காவலர் தேர்வு",
    descEn: "Police Constable",
    descTa: "காவலர் பணிகள்"
  },
  {
    en: "TNUSRB SI",
    ta: "காவல் உதவி ஆய்வாளர்",
    descEn: "Sub Inspector",
    descTa: "உதவி ஆய்வாளர் பணிகள்"
  },
  {
    en: "Other Government Exams",
    ta: "பிற அரசு தேர்வுகள்",
    descEn: "Other Tamil Nadu Exams",
    descTa: "பிற தமிழ்நாடு தேர்வுகள்"
  }
];

let tamil = false;
let selectedExam = "";
let currentQuestion = 0;
let score = 0;
let answered = false;

const questions = [
  {
    en: "What is the capital of Tamil Nadu?",
    ta: "தமிழ்நாட்டின் தலைநகரம் எது?",
    optionsEn: ["Madurai", "Chennai", "Salem", "Trichy"],
    optionsTa: ["மதுரை", "சென்னை", "சேலம்", "திருச்சி"],
    answer: 1
  },
  {
    en: "Who wrote the Thirukkural?",
    ta: "திருக்குறளை எழுதியவர் யார்?",
    optionsEn: ["Kambar", "Avvaiyar", "Thiruvalluvar", "Bharathiyar"],
    optionsTa: ["கம்பர்", "ஔவையார்", "திருவள்ளுவர்", "பாரதியார்"],
    answer: 2
  },
  {
    en: "Which is the highest court in India?",
    ta: "இந்தியாவின் மிக உயர்ந்த நீதிமன்றம் எது?",
    optionsEn: ["High Court", "District Court", "Supreme Court", "Family Court"],
    optionsTa: ["உயர் நீதிமன்றம்", "மாவட்ட நீதிமன்றம்", "உச்ச நீதிமன்றம்", "குடும்ப நீதிமன்றம்"],
    answer: 2
  }
];

const $ = id => document.getElementById(id);

function renderExams(filter = "") {
  $("examList").innerHTML = "";

  exams.forEach(exam => {
    const name = tamil ? exam.ta : exam.en;
    const desc = tamil ? exam.descTa : exam.descEn;

    if (!(name + desc + exam.en).toLowerCase().includes(filter.toLowerCase())) {
      return;
    }

    const card = document.createElement("button");
    card.className = "exam-card";
    card.innerHTML = `
      <h3>${name}</h3>
      <p>${desc}</p>
    `;

    card.addEventListener("click", () => {
  showSyllabus(exam);
});

    $("examList").appendChild(card);
  });
}

function showSyllabus(exam) {
  $("syllabusHeading").textContent = tamil
    ? exam.ta + " - பாடத்திட்டம்"
    : exam.en + " - Syllabus";

  $("syllabusContent").innerHTML = tamil
    ? "<p>இந்த தேர்வுக்கான பாடத்திட்டம் விரைவில் சேர்க்கப்படும்.</p>"
    : "<p>Detailed syllabus will be added soon.</p>";

  $("syllabusSection").classList.remove("hidden");

  $("syllabusSection").scrollIntoView({
    behavior: "smooth"
  });
}

$("backToExams").addEventListener("click", () => {
  $("syllabusSection").classList.add("hidden");

  $("examList").scrollIntoView({
    behavior: "smooth"
  });
});

function updateLanguage() {
  $("languageBtn").textContent = tamil ? "English" : "தமிழ்";
  $("tagline").textContent = tamil
    ? "உங்கள் அரசு தேர்வு வழிகாட்டி"
    : "Your Government Exam Partner";

  $("welcomeTitle").textContent = tamil
    ? "வணக்கம் தேர்வரே! 👋"
    : "Welcome, Aspirant! 👋";

  $("welcomeText").textContent = tamil
    ? "இன்றே தயாராகுங்கள். நாளை வெற்றி பெறுங்கள்."
    : "Prepare today. Succeed tomorrow.";

  $("searchInput").placeholder = tamil
    ? "தேர்வைத் தேடுங்கள்..."
    : "Search your examination...";

  $("examHeading").textContent = tamil
    ? "உங்கள் தேர்வைத் தேர்ந்தெடுக்கவும்"
    : "Choose Your Examination";

  $("practiceHeading").textContent = tamil
    ? "தினசரி பயிற்சி"
    : "Daily Practice";

  $("quizTitle").textContent = tamil
    ? "தினசரி வினாடி வினா"
    : "Daily Quiz";

  $("quizDescription").textContent = tamil
    ? "உங்கள் அறிவை பயிற்சி கேள்விகள் மூலம் சோதியுங்கள்."
    : "Test your knowledge with practice questions.";

  $("startQuiz").textContent = tamil
    ? "வினாடி வினாவை தொடங்கு"
    : "Start Quiz";

  $("footerText").textContent = tamil
    ? "கற்றல் • பயிற்சி • சாதனை"
    : "Learn • Practise • Achieve";

  $("nextQuestion").textContent = tamil ? "அடுத்த கேள்வி" : "Next Question";

  renderExams($("searchInput").value);
}

function showQuestion() {
  const q = questions[currentQuestion];
  answered = false;

  $("questionNumber").textContent = tamil
    ? `கேள்வி ${currentQuestion + 1} / ${questions.length}`
    : `Question ${currentQuestion + 1} / ${questions.length}`;

  $("questionText").textContent = tamil ? q.ta : q.en;
  $("quizFeedback").textContent = "";
  $("nextQuestion").classList.add("hidden");
  $("answerOptions").innerHTML = "";

  const options = tamil ? q.optionsTa : q.optionsEn;

  options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = option;

    button.addEventListener("click", () => checkAnswer(index));
    $("answerOptions").appendChild(button);
  });
}

function checkAnswer(index) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestion];
  const correct = index === q.answer;

  if (correct) score++;

  document.querySelectorAll(".answer-btn").forEach((button, i) => {
    button.disabled = true;

    if (i === q.answer) {
      button.textContent += " ✓";
    } else if (i === index && !correct) {
      button.textContent += " ✗";
    }
  });

  $("quizFeedback").textContent = correct
    ? (tamil ? "சரியான பதில்! 🎉" : "Correct answer! 🎉")
    : (tamil ? "தவறான பதில். சரியான பதிலை குறித்துள்ளோம்." : "Incorrect. The correct answer is marked.");

  $("nextQuestion").classList.remove("hidden");
}

$("languageBtn").addEventListener("click", () => {
  tamil = !tamil;
  updateLanguage();
  if (!$("quizSection").classList.contains("hidden")) {
    showQuestion();
  }
});

$("searchInput").addEventListener("input", event => {
  renderExams(event.target.value);
});

$("startQuiz").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  $("quizSection").classList.remove("hidden");
  showQuestion();
  $("quizSection").scrollIntoView({ behavior: "smooth" });
});

$("nextQuestion").addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } 
else {
  const percentage = Math.round(
    (score / questions.length) * 100
  );

  const history = JSON.parse(
    localStorage.getItem("quizHistory") || "[]"
  );

  history.push({
    date: new Date().toLocaleDateString(),
    score: score,
    total: questions.length,
    percentage: percentage
  });

  localStorage.setItem(
    "quizHistory",
    JSON.stringify(history)
  );

  const bestScore = Math.max(
    ...history.map(item => item.percentage)
  );

  $("#questionNumber").textContent =
    tamil ? "முடிவுகள்" : "Quiz Results";

  $("#questionText").textContent = tamil
    ? `உங்கள் மதிப்பெண்: ${score}/${questions.length} (${percentage}%)`
    : `Your Score: ${score}/${questions.length} (${percentage}%)`;

  $("#answerOptions").innerHTML = "";

  $("#quizFeedback").textContent = tamil
    ? `சிறந்த மதிப்பெண்: ${bestScore}% | மொத்த முயற்சிகள்: ${history.length}`
    : `Best Score: ${bestScore}% | Total Attempts: ${history.length}`;

  $("#nextQuestion").classList.add("hidden");

});

updateLanguage();
