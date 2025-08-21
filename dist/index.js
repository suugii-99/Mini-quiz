"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
// Hjälpfunktion för async/await
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
// Funktion för att kolla svar
function checkAnswer(question, userAnswer) {
    if (userAnswer.trim().toLowerCase() === question.answer.toLowerCase()) {
        console.log("✅ Rätt!");
        return true;
    }
    else {
        console.log(`❌ Fel! Rätt svar var: ${question.answer}`);
        return false;
    }
}
// Main-funktion
async function main() {
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    // Frågebank
    const questions = [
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
