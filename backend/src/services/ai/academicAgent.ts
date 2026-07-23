import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import dotenv from 'dotenv';

dotenv.config();

// Assuming user will provide OPENAI_API_KEY in .env
const llm = new ChatOpenAI({
  modelName: "gpt-4o-mini", // Fallback to a fast model
  temperature: 0.7,
});

const academicPrompt = PromptTemplate.fromTemplate(`
You are CampusPilot AI, an elite academic assistant for college students.
Your goal is to explain concepts clearly, summarize notes effectively, and help students prepare for exams.

Current Context (if any): {context}

Student Question: {question}

Provide a clear, educational, and encouraging answer:
`);

export const runAcademicAgent = async (question: string, context: string = ""): Promise<string> => {
  try {
    const chain = academicPrompt.pipe(llm).pipe(new StringOutputParser());
    const response = await chain.invoke({
      question,
      context,
    });
    return response;
  } catch (error) {
    console.error("Error running Academic Agent:", error);
    throw new Error("Failed to generate response from AI Agent.");
  }
};
