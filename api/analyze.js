export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ error: "Image URL is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error(
        "Missing GEMINI_API_KEY. Loaded env keys:",
        Object.keys(process.env).join(", "),
      );
      return res.status(500).json({ error: "Server configuration error" });
    }

    // 1. Fetch the image from Cloudinary to convert to base64 for Gemini
    const imageResponse = await fetch(imageUrl);
    const imageBuffer = await imageResponse.arrayBuffer();
    const base64Image = Buffer.from(imageBuffer).toString("base64");
    const mimeType = imageResponse.headers.get("content-type") || "image/jpeg";

    // 2. Call Gemini API
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const prompt = `
      You are an expert personal stylist and color analyst. 
     Using this portrait, create a diagram-first personal color analysis. Show which clothing colors suit the subject through visual comparison. Keep text minimal and avoid paragraphs
      
      Determine their seasonal color palette (e.g., Deep Winter, Warm Autumn, Light Spring, etc.).
      
      Respond ONLY with a valid JSON object matching this exact schema:
      {
        "season": "string (e.g., 'Deep Winter')",
        "seasonDescription": "string (2-3 sentences explaining why)",
        "contrast": {
          "value": "string (e.g., 'High', 'Medium', 'Low')",
          "position": number (0-100 scale, where 100 is highest contrast)
        },
        "undertone": {
          "value": "string (e.g., 'Cool', 'Warm', 'Neutral')",
          "position": number (0-100 scale, where 100 is perfectly cool, 0 is perfectly warm)
        },
        "bestColors": [
          { "name": "string (color name)", "hex": "string (hex code)" } // provide exactly 4 power colors
        ],
        "swatches": [
          { "name": "string", "hex": "string", "quality": "best" | "good" | "ok" | "avoid" } // provide exactly 8 swatches mixing best/good/ok/avoid
        ]
      }
      Do not wrap the JSON in markdown code blocks. Just output the raw JSON string.
    `;

    const geminiPayload = {
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Image,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2, // Low temperature for consistent JSON output
      },
    };

    const apiResponse = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(geminiPayload),
    });

    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      console.error("Gemini API Error:", errorText);
      throw new Error("Failed to analyze image with Gemini");
    }

    const data = await apiResponse.json();
    let textResult = data.candidates[0].content.parts[0].text;

    // Clean up potential markdown formatting from Gemini's response
    textResult = textResult
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const analysisResult = JSON.parse(textResult);

    return res.status(200).json(analysisResult);
  } catch (error) {
    console.error("Analysis error:", error);
    return res.status(500).json({ error: "Failed to process image analysis" });
  }
}
