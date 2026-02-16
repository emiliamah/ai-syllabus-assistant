// index.js
import OpenAI from "openai";
import readlineSync from "readline-sync";
import dotenv from "dotenv";

dotenv.config();


const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Sample syllabus context
const SYLLABUS = `
Course: Math
Office hours: Monday 1 - 2 PM
Final project due: May 10, 2026
`;


async function main() {
    console.log("AI Syllabus Assistant (type 'exit' to quit)\n");

    while (true) {
        const question = readlineSync.question(
            "Ask a syllabus question (type 'exit' to quit): "
        );

        if (question.trim().toLowerCase() === "exit") {
            console.log("\nGoodbye!");
            break;
        }

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content:
                        "You are a course syllabus assistant. Answer ONLY using the syllabus text provided. If the answer is not in the syllabus, say you cannot find it.",
                },
                { role: "system", content: `SYLLABUS:\n${SYLLABUS}` },
                { role: "user", content: question },
            ],
        });

        console.log("\nAnswer:");
        console.log(response.choices[0].message.content);
        console.log();
    }
}

main();