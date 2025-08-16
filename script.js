const questions = [
  {
    question: "HTML ka full form kya hai?",
    options: ["Hyper Text Makeup Language", "Hyper Text Markup Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"],
    answer: 1
  },
  {
    question: "CSS ka use kis liye hota hai?",
    options: ["Database", "Styling", "Programming", "Server"],
    answer: 1
  },
  {
    question: "JavaScript ko kis ke liye use karte hain?",
    options: ["Design", "Styling", "Interactivity", "Database"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(index);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
    scoreEl.textContent = `Score: ${score}`;
  }
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    questionEl.textContent = "🎉 Quiz Khatam! Final Score: " + score;
    optionsEl.innerHTML = "";
    nextBtn.style.display = "none";
  }
});

// Start the quiz
loadQuestion();
nextBtn.style.display = "none";
