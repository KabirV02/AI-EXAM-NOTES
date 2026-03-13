
// export const generateGeminiResponse = async(prompt) => {    
//     const GEMINI_URL = process.env.GEMINI_MODEL_URL;
//     try {
//         const response = await fetch(`${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`,{
//             method : "POST",
//             headers : {
//                 "Content-Type" : "application/json"
//         },
//         body : JSON.stringify({
//             contents: [
//                 {
//                     parts : [
//                         {
//                             text: prompt
//                         }
//                     ]
//                 }
//             ]
//         })
//     })
    
//     if(!response.ok){
//         const err = await response.text()
//         throw new Error(err)
//     }
//     const data = await response.json()
    
//     const text = data.candidates?.[0]?.content?.parts?.[0]?.text
    
//     if(!text){
//         throw new Error("No text returned from Gemini")
//     }
    
//     const cleanText = text
//     .replace(/```json/g,"")
//     .replace(/```/g,"")
//     .trim()

//     return JSON.parse(cleanText)
    
//     } catch (error) {
//         console.error("Gemini Error ", error)
//         throw new Error(error.message)
//     }
// }

export const generateGeminiResponse = async (prompt) => {

    const GEMINI_URL = process.env.GEMINI_MODEL_URL;

    try {

        const response = await fetch(`${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            { text: prompt }
                        ]
                    }
                ],
                generationConfig: {
                    temperature: 0.2
                }
            })
        });

        if (!response.ok) {
            const err = await response.text();
            throw new Error(err);
        }

        const data = await response.json();

        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!text) {
            throw new Error("No text returned from Gemini");
        }

        // Remove markdown blocks if Gemini sends them
        const cleanText = text
            .replace(/```[a-zA-Z]*/g, "")
            .replace(/```/g, "")
            .trim();

        // Extract JSON safely
        const jsonMatch = cleanText.match(/\{[\s\S]*\}/);

        if (!jsonMatch) {
            console.error("Gemini Raw Response:", cleanText);
            throw new Error("No valid JSON found in Gemini response");
        }

        // Safe JSON parse
        let parsed;

        try {
            parsed = JSON.parse(jsonMatch[0]);
        } catch (parseError) {
            console.error("JSON Parse Failed:");
            console.error(jsonMatch[0]);
            throw new Error("Gemini returned invalid JSON");
        }

        return parsed;

    } catch (error) {
        console.error("Gemini Error:", error);
        throw new Error(error.message);
    }
};