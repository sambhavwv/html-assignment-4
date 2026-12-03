// Prompt Quizzer - Assignment 4
// Name: Sambhav Chauhan
// Course: BCA AI & Data Science, K.R. Mangalam University
//
// How to run: open the browser Console, paste this whole file, press Enter.

// Quiz questions array: each item is an object with a question and an answer
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Which language is used to make web pages interactive?", answer: "JavaScript" },
  { question: "Which HTML tag creates the largest heading?", answer: "h1" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" }
];

// Function that holds all the quiz logic
function runQuiz() {
  let score = 0; // Score starts at zero

  // Loop through every question, one by one
  for (let i = 0; i < quizQuestions.length; i++) {
    // Ask the question and store the response
    let userAnswer = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + quizQuestions[i].question
    );

    // If the user pressed Cancel, prompt() gives null, so treat it as an empty answer
    if (userAnswer === null) {
      userAnswer = "";
    }

    // Normalize both answers: lowercase and remove extra spaces
    const cleanUserAnswer = userAnswer.toLowerCase().trim();
    const cleanCorrectAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check the answer and give immediate feedback
    if (cleanUserAnswer === cleanCorrectAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // Show the final score
  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
