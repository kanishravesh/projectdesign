const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");
const { HumanMessage, SystemMessage } = require("@langchain/core/messages");

// USING THE LATEST STANDARD MODEL (2026)
const model = new ChatGoogleGenerativeAI({
  modelName: "gemini-2.5-flash", 
  maxOutputTokens: 4096,        
  apiKey: process.env.GEMINI_API_KEY,
});

/**
 * Generates a system architecture plan based on user input.
 * @param {string} projectDescription - The user's idea
 * @returns {object} - JSON with title, description, techStack, and mermaid code.
 */
const generateArchitecture = async (projectDescription) => {
  try {

    const prompt = `
      You are an expert Software Architect. 
      Analyze the following project idea: "${projectDescription}".
      
      Return a STRICT JSON object (no markdown formatting, just raw JSON) with the following structure:
      {
        "title": "A professional title for the project",
        "description": "A technical summary of the system",
        "techStack": ["List", "of", "technologies"],
        "diagramCode": "Mermaid.js sequenceDiagram code. IMPORTANT: Use SHORT, SIMPLE, ONE-WORD alphanumeric IDs for participants (e.g., 'API', 'DB', 'User'). Do NOT use spaces or slashes in IDs. Do NOT use 'participant User/App'. Use 'participant User as User/App'.",
        "explanation": "Brief explanation of the design choices"
      }
    `;

    const response = await model.invoke([
      new SystemMessage("You are a senior software architect who outputs only valid JSON."),
      new HumanMessage(prompt),
    ]);


    let cleanText = response.content.replace(/```json/g, "").replace(/```/g, "").trim();
    
    return JSON.parse(cleanText);

  } catch (error) {
    console.error("AI Generation Error:", error);
    throw new Error("Failed to generate architecture");
  }
};

module.exports = { generateArchitecture };