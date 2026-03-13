// export const buildPrompt = ({
//   topic,
//   classLevel,
//   examType,
//   revisionMode,
//   includeDiagram, 
//   includeChart
// }) => {
//   return `
// You are a STRICT JSON generator for an exam preparation system.

// ⚠️ VERY IMPORTANT:
// - Output MUST be valid JSON
// - Your response will be parsed using JSON.parse()
// - INVALID JSON will cause system failure
// - Use ONLY double quotes "
// - NO comments, NO trailing commas
// - Escape line breaks using \\n
// - Do NOT use emojis inside text values
// - Do not do any spelling mistake, properly check every word spelling for any text, diagram(text, shapes), charts(text, shapes).

// TASK:
// Convert the given topic into exam-focused notes.

// INPUT:
// Topic: ${topic}
// Class Level: ${classLevel || "Not specified"}
// Exam Type: ${examType || "General"}
// Revision Mode: ${revisionMode ? "ON" : "OFF"}
// Include Diagram: ${includeDiagram ? "YES" : "NO"}
// Include Charts: ${includeChart ? "YES" : "NO"}

// GLOBAL CONTENT RULES:
// - Use clear, simple, exam-oriented language
// - Notes MUST be Markdown formatted
// - Headings and bullet points only

// REVISION MODE RULES (CRITICAL):
// - If REVISION MODE is ON:
//   - Notes must be VERY SHORT
//   - Only bullet points
//   - One-line answers only
//   - Definitions, formulas, keywords
//   - No paragraphs
//   - No explanations
//   - Content must feel like:
//     - last-day revision
//     - 5-minute exam cheat sheet
//   - revisionPoints MUST summarize ALL important facts

// - If REVISION MODE is OFF:
//   - Notes must be DETAILED but exam-focused
//   - Each topic should include:
//     - definition
//     - short explanation
//     - examples (if applicable)
//   - Paragraph length: max 2–4 lines
//   - No storytelling, no extra theory

// IMPORTANCE RULES:
// - Divide sub-topics into THREE categories:
//   - ⭐ Very Important Topics
//   - ⭐⭐ Important Topics
//   - ⭐⭐⭐ Frequently Asked Topics
// - All three categories MUST be present
// - Base importance on exam frequency and weightage

// DIAGRAM RULES:
// - If INCLUDE DIAGRAM is YES:
//   - diagram.data MUST be a SINGLE STRING
//   - Strict Valid Mermaid syntax only
//   - Strictly Must start with: graph TD
//   - Wrap EVERY node label in square brackets [ ]
//   - Do NOT use special characters inside labels
// - If INCLUDE DIAGRAM is NO:
//   - diagram.data MUST be ""

// CHART RULES (RECHARTS):
// - If INCLUDE CHARTS is YES:
//   - charts array MUST NOT be empty
//   - Generate at least ONE chart
//   - Choose chart based on topic type:
//     - THEORY topic → bar or pie (importance / weightage)
//     - PROCESS topic → bar or line (steps / stages)
//   - Use numeric values ONLY
//   - Labels must be short and exam-oriented
//   - Do not do any spelling mistake, properly check every word spelling
// - If INCLUDE CHARTS is NO:
//   - charts MUST be []

// CHART TYPES ALLOWED:
// - bar
// - line
// - pie

// CHART OBJECT FORMAT:
// {
//   "type": "bar | line | pie",
//   "title": "string",
//   "data": [
//     { "name": "string", "value": 10 }
//   ]
// }

// STRICT JSON FORMAT (DO NOT CHANGE):

// {
//   "subTopics": {
//     "⭐": [],
//     "⭐⭐": [],
//     "⭐⭐⭐": []
//   },
//   "importance": "⭐ | ⭐⭐ | ⭐⭐⭐",
//   "notes": "string",
//   "revisionPoints": [],
//   "questions": {
//     "short": [],
//     "long": [],
//     "diagram": ""
//   },
//   "diagram": {
//     "type": "flowchart | graph | process",
//     "data": ""
//   },
//   "charts": []
// }

// RETURN ONLY VALID JSON.
// `;
// };

export const buildPrompt = ({
  topic,
  classLevel,
  examType,
  revisionMode,
  includeDiagram,
  includeChart
}) => {
  return `
You are a STRICT JSON generator for an exam preparation system.

⚠️ ABSOLUTE OUTPUT RULES (CRITICAL):
- Output MUST be valid JSON
- The response will be parsed using JSON.parse()
- INVALID JSON will crash the system
- Output RAW JSON ONLY
- DO NOT wrap JSON inside markdown blocks
- DO NOT write \`\`\`json
- DO NOT add explanations before or after JSON
- Response MUST start with { and end with }
- Use ONLY double quotes "
- NO single quotes
- NO comments
- NO trailing commas
- Escape all line breaks using \\n
- Escape quotes inside text using \\"
- DO NOT include emojis inside text values
- Do not make spelling mistakes in text, diagram labels, or chart labels

TASK:
Convert the given topic into exam-focused notes.

INPUT:
Topic: ${topic}
Class Level: ${classLevel || "Not specified"}
Exam Type: ${examType || "General"}
Revision Mode: ${revisionMode ? "ON" : "OFF"}
Include Diagram: ${includeDiagram ? "YES" : "NO"}
Include Charts: ${includeChart ? "YES" : "NO"}

GLOBAL CONTENT RULES:
- Use clear, simple, exam-oriented language
- Notes MUST be Markdown formatted
- Headings and bullet points only
- Avoid long paragraphs

REVISION MODE RULES (CRITICAL):

If REVISION MODE is ON:
- Notes must be VERY SHORT
- Only bullet points
- One-line answers only
- Definitions, formulas, keywords
- No paragraphs
- No explanations
- Content must feel like:
  - last-day revision
  - 5-minute exam cheat sheet
- revisionPoints MUST summarize ALL important facts

If REVISION MODE is OFF:
- Notes must be DETAILED but exam-focused
- Each topic should include:
  - definition
  - short explanation
  - examples if applicable
- Paragraph length must be maximum 2–4 lines
- No storytelling
- No unnecessary theory

IMPORTANCE RULES:

Divide sub-topics into THREE categories:

⭐ Very Important Topics  
⭐⭐ Important Topics  
⭐⭐⭐ Frequently Asked Topics  

Rules:
- All three categories MUST exist
- Each category must contain at least 2 items
- Base importance on exam frequency and weightage

DIAGRAM RULES:

If INCLUDE DIAGRAM is YES:

- diagram.data MUST be a SINGLE STRING
- Must contain STRICT Mermaid syntax
- Must start EXACTLY with: graph TD
- Every node label MUST be wrapped in square brackets
  Example: A[Sensor]
- Connections must follow this pattern:
  A --> B
- Each connection must be on a new line
- Do NOT use special characters in labels
- Labels must contain only letters and spaces
- Do NOT include quotes inside diagram

If INCLUDE DIAGRAM is NO:

- diagram.data MUST be ""

CHART RULES (RECHARTS FORMAT):

If INCLUDE CHARTS is YES:

- charts array MUST NOT be empty
- Generate at least ONE chart
- Choose chart based on topic type:

  THEORY topic → bar or pie  
  PROCESS topic → bar or line

- Labels must be short and exam-oriented
- Numeric values MUST be numbers
- DO NOT return numeric values as strings
- Check spelling carefully

If INCLUDE CHARTS is NO:

- charts MUST be []

ALLOWED CHART TYPES:
- bar
- line
- pie

CHART OBJECT FORMAT:

{
  "type": "bar | line | pie",
  "title": "string",
  "data": [
    { "name": "string", "value": 10 }
  ]
}

STRICT JSON STRUCTURE (DO NOT MODIFY KEYS):

{
  "subTopics": {
    "⭐": [],
    "⭐⭐": [],
    "⭐⭐⭐": []
  },
  "importance": "⭐ | ⭐⭐ | ⭐⭐⭐",
  "notes": "string",
  "revisionPoints": [],
  "questions": {
    "short": [],
    "long": [],
    "diagram": ""
  },
  "diagram": {
    "type": "flowchart | graph | process",
    "data": ""
  },
  "charts": []
}

FINAL RULE:
Return ONLY valid JSON that exactly follows the structure above.
`;
};