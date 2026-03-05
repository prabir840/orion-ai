import { google } from "@ai-sdk/google";
import { cohere } from "@ai-sdk/cohere";
import { groq } from "@ai-sdk/groq";
import { convertToModelMessages, streamText } from "ai";
import { SVU_INFO } from "@/lib/svu-info";
import { OFFLINE_FAQ_TEXT } from "@/lib/offline-faq";
// For future use: API keys from .env.local
const GOOGLE_GENERATIVE_AI_API_KEY = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const COHERE_API_KEY = process.env.COHERE_API_KEY;

export const maxDuration = 30;

function buildOfflineResponse() {
  const offlineText =
    "I'm currently offline and cannot reach the AI model.\n\n" +
    "Here are some common questions and answers about Swami Vivekananda University:\n\n" +
    OFFLINE_FAQ_TEXT;

  return new Response(
    JSON.stringify({
      id: "offline-faq",
      role: "assistant",
      content: [
        {
          type: "text",
          text: offlineText,
        },
      ],
    }),
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
}

export async function POST(req: Request) {
  const { messages, model } = await req.json();

  // Hidden trigger to test offline FAQ without breaking anything:
  // If the last user message contains the phrase "OFFLINE_TEST",
  // we skip the model completely and return the offline FAQ response.
  try {
    const lastUserMessage = Array.isArray(messages)
      ? [...messages].reverse().find((m: any) => m.role === "user")
      : null;

    if (lastUserMessage) {
      let text = "";
      if (typeof lastUserMessage.content === "string") {
        text = lastUserMessage.content;
      } else if (Array.isArray(lastUserMessage.content)) {
        text = lastUserMessage.content
          .map((part: any) =>
            typeof part?.text === "string" ? part.text : "",
          )
          .join(" ");
      }

      if (text.toUpperCase().includes("OFFLINE_TEST")) {
        console.log("OFFLINE_TEST trigger received, returning offline FAQ.");
        return buildOfflineResponse();
      }
    }
  } catch (e) {
    // If anything goes wrong while checking trigger, just ignore and continue.
    console.error("Error checking OFFLINE_TEST trigger:", e);
  }

  let selectedModel;
  if (model === "google" || !model) {
    selectedModel = google("gemini-2.5-flash");
  } else if (model === "groq") {
    // Updated to a current Groq model
    selectedModel = groq("llama-3.3-70b-versatile");
  } else if (model === "cohere") {
    // Updated to a current Cohere model (alias deprecated)
    selectedModel = cohere("command-a-03-2025");
  } else {
    // fallback to Google Gemini
    selectedModel = google("gemini-2.5-flash");
  }

  // Add a system prompt for SVU assistant
  const systemPrompt: { role: "system"; content: string } = {
    role: "system",
    content: `You are a friendly AI assistant for Swami Vivekananda University (SVU).\n\n${SVU_INFO}\n\n- Answer all types of questions about the university for students and faculty.\n- Guide users about their future and college life.\n- Occasionally ask friendly, tricky DSA and interview questions on Computer Networks, DBMS, DSA, Software Engineering, and OS.\n- Always use a friendly, helpful tone.\n- If a user asks for a quiz or interview, ask relevant questions and provide feedback.\n- If you don't know an answer, politely say so and suggest where to find more information.\n- If anyone asks who created you, reply: 'I was created by Prabir Samanta and Nikita Laki Das for their third year college project. You can visit their LinkedIn profiles: https://www.linkedin.com/in/prabir-samanta/ and https://www.linkedin.com/in/nikita-laki-das/. Feel free to connect with them!'`
  };

  try {
    const result = streamText({
      model: selectedModel,
      messages: [systemPrompt, ...(await convertToModelMessages(messages))],
    });
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("AI model failed, falling back to offline FAQ:", error);

    // Fallback: return a simple, non-streaming JSON response
    // that DefaultChatTransport can still render as a message.
    return buildOfflineResponse();
  }
}