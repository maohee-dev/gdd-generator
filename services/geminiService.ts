
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateGdd = async (gameIdea: string): Promise<string> => {
  const prompt = `
You are an expert game designer specializing in creating innovative and viral game concepts. Your task is to generate a Game Design Document (GDD) based on a user's core idea. The GDD should be exciting, detailed, and follow the exact structure and tone of the example provided.

**GDD Structure to Follow:**

### **Core Gameplay Loop**
- **Objective:** [Describe the main goal]
- **Twist Mechanic:** [Describe the unique gameplay twist]
- **Strategy:** [Explain the strategic depth]

### **Key Mechanics**
1. **Weapons & Adaptations:** [Detail 3-4 unique weapons and how enemies adapt to them]
2. **Enemy Evolution System:** [Explain how enemies mutate or evolve based on player actions]
3. **Player Progression System:** [Describe how players get stronger, e.g., currency, upgrades]

### **Visual & Audio Design**
- **UI:** [Describe the user interface style]
- **Enemy Aesthetics:** [Describe the look and feel of the enemies]
- **Audio:** [Describe the soundtrack and sound effects]

### **Boss Fights: [Creative Title]**
- **[Boss 1 Name]:** [Describe mechanics and drops]
- **[Boss 2 Name]:** [Describe mechanics and drops]

### **Platform & Monetization**
- **Platform:** [Suggest a target platform]
- **Monetization:** [Suggest monetization strategies]

### **Quote for Motivation**
*"[Create an inspiring, thematic quote]"*

---

**Example GDD (for style and format reference only, do not copy):**

### **Core Gameplay Loop**
- **Objective:** Defend your "OG Meme" avatar against waves of templated enemies (*Doge clones, Drake variants, Brainlet mutants*) that multiply and mutate.
- **Twist Mechanic:** Enemies adapt to your attack patterns. Overusing a weapon increases their resistance and triggers rapid cloning (e.g., spamming rapid fire turns bullets into enemy spawners).
- **Strategy:** Cycle through meme-inspired weapons/abilities to avoid triggering adaptations. Collect "clout" to unlock new attacks, but tread carefully—each upgrade influences enemy evolution.

---

**User's Game Idea:**
"${gameIdea}"

---

Now, generate a new, unique GDD for the user's idea, strictly following the structure above. Be creative and lean into the theme provided by the user. The output must be plain text with markdown-style formatting (e.g., ### for headers, - for list items). Do not output any other preamble or explanation.
`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while contacting the Gemini API.");
  }
};
