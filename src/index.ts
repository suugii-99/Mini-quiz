import readline from "node:readline";

// Typ för en quizfråga
type Question = {
  text: string;
  answer: string;
  help?: string;
};

// Hjälpfunktion för async/await
function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

// Funktion för att kolla svar
function checkAnswer(question: Question, userAnswer: string): boolean {
  if (userAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
    console.log("✅ Rätt!");
    return true;
  } else {
    console.log(`❌ Fel! Rätt svar var: ${question.answer}`);
    return false;
  }
}

// Main-funktion
async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  // Frågebank
  const questions: Question[] = [
    { text: "Vad heter huvudstaden i Sverige?", answer: "Stockholm" },
    { text: "Har Sverige kung? (ja/nej)", answer: "ja" },
    { text: "Vem var första kungen av Sverige?", answer: "Olof Skötkonung" },
    
  ];

  let score = 0;

  for (const q of questions) {
    const userAnswer = await ask(rl, q.text);
    if (checkAnswer(q, userAnswer)) {
      score++;
    }
  }

  console.log(`\nDu fick ${score} av ${questions.length} rätt! 🎉`);
  rl.close();
}

main();
