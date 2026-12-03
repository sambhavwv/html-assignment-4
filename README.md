# Prompt Quizzer (Assignment 4)

A simple JavaScript quiz game that runs entirely in the browser Developer Tools Console.
It uses `prompt()` to ask questions and `alert()` to give feedback. There is no quiz
interface on the web page.

- **Name:** Sambhav Chauhan
- **Course:** BCA AI & Data Science
- **University:** K.R. Mangalam University
- **GitHub:** sambhavwv

## Files

| File | Purpose |
|------|---------|
| `quiz.js` | The complete quiz code (paste this into the Console) |
| `index.html` | A plain page with short run instructions (no quiz UI) |
| `README.md` | This file |

## How to run the quiz in the Console

1. Open `index.html` in Google Chrome or Microsoft Edge (or open any page, such as a new tab).
2. Press **F12** (or **Ctrl + Shift + J**) to open Developer Tools, then click the **Console** tab.
3. Open `quiz.js` in a text editor, select all the code (**Ctrl + A**) and copy it (**Ctrl + C**).
4. Click inside the Console, paste the code (**Ctrl + V**) and press **Enter**.
   - If the browser warns about pasting, type `allow pasting`, press Enter, then paste again.
5. The quiz starts straight away. A prompt box shows each question: type your answer and click **OK**.
6. After each answer, an alert tells you whether you were correct or shows the right answer.
7. After the last question, an alert shows your final score.

To play again, type `runQuiz()` in the Console and press Enter.

If the browser stops showing dialog boxes (for example after ticking
"Prevent this page from creating additional dialogs"), reload the page and try again.

## How the code meets the assignment

- `quizQuestions` is an array of objects, each with a `question` and an `answer` (6 questions).
- `runQuiz()` holds all the quiz logic.
- `score` is declared inside `runQuiz()` and starts at `0`.
- A `for` loop goes through every question.
- `prompt()` collects each answer.
- `toLowerCase()` and `trim()` are applied to the answer so case and extra spaces do not matter.
- An `if-else` checks the answer and updates the score.
- `alert()` gives immediate feedback after every question.
- A final `alert()` shows the score out of the total number of questions.

## Questions

1. What is the capital of France?
2. Which planet is known as the Red Planet?
3. What is 5 + 7?
4. Which language is used to make web pages interactive?
5. Which HTML tag creates the largest heading?
6. Which keyword declares a constant in JavaScript?
