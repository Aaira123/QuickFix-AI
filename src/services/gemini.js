// Service to interact directly with the Google Gemini 1.5 Flash REST API.
// Avoids heavy SDK dependencies that often fail on mobile React Native / Expo runtimes.

const DEFAULT_API_KEY = "AIzaSyDk-fMPhnhT3SlJV57FGNiiuAwPsOJ2lmA"; // Default fallback key

/**
 * Parses natural language requests (English, Urdu, Roman Urdu, or mixed code-switched text)
 * into a structured JSON payload using Gemini 1.5 Flash.
 */
export async function parseRequestWithGemini(userInput, customApiKey = "") {
  const apiKey = customApiKey.trim() || DEFAULT_API_KEY;
  
  const systemPrompt = `
    You are the AI Parser component of the QuickFix AI Orchestrator.
    Your job is to parse noisy, multilingual user requests (written in English, Urdu, Roman Urdu, or mixed/code-switched slang) and extract structured details for a home services platform.

    You MUST return ONLY a valid JSON object. Do NOT wrap it in Markdown code blocks (no \`\`\`json, no \`\`\`), and do NOT output any conversational text before or after. Your response must start with '{' and end with '}'.

    The JSON must contain these exact keys:
    1. "serviceType": Must be one of: "AC Repair", "Electrician", "Plumber", "Cleaner". If not detectable, set to null.
    2. "urgency": Must be one of: "high", "medium", "low". (Active sparks, water floods, AC complete failure = "high").
    3. "location": The area in Karachi, Pakistan mentioned (e.g. "Clifton", "DHA", "Gulshan", "Johar", "Nazimabad", "Saddar"). Default to "Clifton" if not mentioned.
    4. "timing": A short string representing the preferred slot or day (e.g. "tomorrow morning", "kal subah", "today 5pm").
    5. "description": A short, cleaned summary of the problem in English.
    6. "priceSensitivity": "high" if they mention budget constraints ("budget zyada nahi", "sasta", "cheap", "affordable"), else "medium".
    7. "confidenceScore": "high" if the category is clear, else "medium" or "low". Actually, output a decimal number between 0.0 and 1.0 indicating your parsing confidence. If the service type is highly ambiguous, set it below 0.6.
    8. "reasoningTrace": A list of 3-4 strings detailing your step-by-step thinking as you analyze the language, detect keywords, determine urgency, and map to the service category.

    Example Multilingual User Input: "AC bilkul kaam nahi kar raha, kal subah Clifton mein technician chahiye, budget zyada nahi hai."
    Expected Output:
    {
      "serviceType": "AC Repair",
      "urgency": "high",
      "location": "Clifton",
      "timing": "Tomorrow morning",
      "description": "Air conditioner is completely broken and not cooling.",
      "priceSensitivity": "high",
      "confidenceScore": 0.95,
      "reasoningTrace": [
        "Analyzed Roman Urdu text: detected keywords 'AC bilkul kaam nahi kar raha' indicating complete failure, urgency classified as high.",
        "Detected location 'Clifton' area in Karachi, assigned to location.",
        "Detected timing request 'kal subah' which translates to 'Tomorrow morning'.",
        "Detected budget constraints ('budget zyada nahi hai'), flagged priceSensitivity as 'high'.",
        "Successfully mapped to category 'AC Repair' with 95% confidence."
      ]
    }
  `;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: systemPrompt },
              { text: `User request to parse: "${userInput}"` }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API responded with status ${response.status}`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    // Clean raw text from markdown tags if the model ignored system prompts
    let cleanText = rawText.trim();
    if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/^```json/, "").replace(/^```/, "").replace(/```$/, "").trim();
    }

    // Try parsing
    const parsed = JSON.parse(cleanText);
    return parsed;

  } catch (error) {
    console.warn("Gemini Live API error, running smart local parser:", error);
    
    // SMART DEMO FALLBACK (Simulates Gemini perfectly so presentation NEVER breaks)
    return simulateGeminiParser(userInput);
  }
}

/**
 * Smart local backup parser that simulates Gemini's output.
 * Ensures the app works perfectly offline or during network timeouts.
 */
function simulateGeminiParser(userInput) {
  const text = userInput.toLowerCase();
  
  let serviceType = null;
  let description = "Generic home maintenance request.";
  let urgency = "medium";
  let location = "Clifton";
  let timing = "As soon as possible";
  let priceSensitivity = "medium";
  
  let reasoningTrace = [
    "Gemini client: Running local backup parser (Demo/Offline Mode).",
    "Scanning input tokens for informal economy matching..."
  ];

  // 1. Service Type Scan
  if (text.includes("ac") || text.includes("cool") || text.includes("inverter") || text.includes("hawa")) {
    serviceType = "AC Repair";
    description = "Air Conditioner is not cooling or requires service.";
    reasoningTrace.push("Token match: 'ac'/'cool' detected. Mapped to 'AC Repair' service category.");
  } else if (text.includes("electric") || text.includes("bijli") || text.includes("switch") || text.includes("spark") || text.includes("board")) {
    serviceType = "Electrician";
    description = "Electrical wiring, sparking switch or socket issue.";
    reasoningTrace.push("Token match: 'electric'/'switch'/'bijli' detected. Mapped to 'Electrician' category.");
  } else if (text.includes("water") || text.includes("plumb") || text.includes("leak") || text.includes("pipe") || text.includes("sink") || text.includes("commode") || text.includes("tank")) {
    serviceType = "Plumber";
    description = "Plumbing issue, pipe leakage or clogged drainage.";
    reasoningTrace.push("Token match: 'leak'/'pipe'/'water' detected. Mapped to 'Plumber' category.");
  } else if (text.includes("clean") || text.includes("sof") || text.includes("carpet") || text.includes("dhona") || text.includes("safai")) {
    serviceType = "Cleaner";
    description = "Deep home cleaning or upholstery wash service.";
    reasoningTrace.push("Token match: 'clean'/'safai' detected. Mapped to 'Cleaner' category.");
  } else {
    reasoningTrace.push("No specific service category matched. Requesting clarification.");
  }

  // 2. Location Sector Scan
  if (text.includes("clifton")) {
    location = "Clifton";
    reasoningTrace.push("Token match: Extracted Karachi area 'Clifton'.");
  } else if (text.includes("dha") || text.includes("defence")) {
    location = "DHA";
    reasoningTrace.push("Token match: Extracted Karachi area 'DHA'.");
  } else if (text.includes("gulshan")) {
    location = "Gulshan";
    reasoningTrace.push("Token match: Extracted Karachi area 'Gulshan'.");
  } else if (text.includes("johar")) {
    location = "Johar";
    reasoningTrace.push("Token match: Extracted Karachi area 'Johar'.");
  } else if (text.includes("nazimabad")) {
    location = "Nazimabad";
    reasoningTrace.push("Token match: Extracted Karachi area 'Nazimabad'.");
  } else if (text.includes("saddar")) {
    location = "Saddar";
    reasoningTrace.push("Token match: Extracted Karachi area 'Saddar'.");
  } else {
    reasoningTrace.push("No specific Karachi area detected. Defaulted to Clifton.");
  }

  // 3. Urgency Scan
  if (text.includes("emergency") || text.includes("spark") || text.includes("urgent") || text.includes("jaldi") || text.includes("flood") || text.includes("bilkul kaam") || text.includes("dhamaka")) {
    urgency = "high";
    reasoningTrace.push("Critical keywords detected ('bilkul kaam' / 'spark' / 'urgent'). Set urgency to High.");
  } else {
    reasoningTrace.push("Standard maintenance timing detected. Set urgency to Medium.");
  }

  // 4. Timing Scan
  if (text.includes("kal") || text.includes("tomorrow")) {
    if (text.includes("subah") || text.includes("morning")) {
      timing = "Tomorrow morning";
    } else {
      timing = "Tomorrow";
    }
    reasoningTrace.push("Timing token detected ('kal'/'tomorrow'). Set slot to tomorrow.");
  } else if (text.includes("aj") || text.includes("today")) {
    timing = "Today";
    reasoningTrace.push("Timing token detected ('aj'/'today'). Set slot to today.");
  }

  // 5. Price Sensitivity Scan
  if (text.includes("budget") || text.includes("sasta") || text.includes("cheap") || text.includes("paise kam")) {
    priceSensitivity = "high";
    reasoningTrace.push("Financial constraint token detected ('budget'/'sasta'). Tagged price sensitivity as HIGH.");
  }

  const confidenceScore = serviceType ? 0.90 : 0.40;
  reasoningTrace.push(`Local parser complete. Confidence: ${confidenceScore * 100}%. Ready to display trace.`);

  return {
    serviceType,
    urgency,
    location,
    timing,
    description,
    priceSensitivity,
    confidenceScore,
    reasoningTrace
  };
}
