# QuickLaunch

## Overview

QuickLaunch is a lightweight **internal content drafting tool** designed for teams inside an organization (HR, Operations, Marketing) to rapidly create structured draft pages for onboarding, internal tool launches, and company-wide initiatives.

The goal of the project is not to produce final, polished copy, but to accelerate the **first-draft phase** while keeping humans firmly in control of the final content.

This project was built as an evaluation task with a focus on:

* Clear thinking and clean architecture
* Practical AI integration patterns
* Human-in-the-loop design
* Readable, maintainable React code

---

## Key Features

* Simple input interface for internal descriptions
* Structured draft generation including:

  * Hero title
  * Hero subtitle
  * Key highlights (features)
  * Call-to-action (CTA)
* Inline editing of all generated content
* Clean, light-themed internal-tool UI
* Deterministic content generation logic designed to be AI-ready

---

## Tech Stack

* **Frontend:** React (Create React App)
* **Styling:** Plain CSS (light theme)
* **AI Layer:** Deterministic content generation logic (LLM-ready architecture)

No backend is required for this version.

---

## AI / Content Generation Approach

QuickLaunch uses a structured content generation layer that simulates how an AI system would transform an unstructured prompt into organized content blocks.

### How it works:

1. The user provides a short internal description (e.g., onboarding, HR update, internal tool launch).
2. The generator performs lightweight intent detection using keyword analysis.
3. Based on the detected context, predefined content templates are mapped to a structured output schema.
4. The generated content is displayed and made fully editable.

Although the current implementation is deterministic, the architecture is intentionally designed so that the generation function can be replaced with a real LLM (OpenAI, Gemini, Claude, etc.) without changing the UI or data flow.

This mirrors real-world internal tools where reliability, predictability, and human review are essential.

---

## Human-in-the-Loop Editing

All generated content blocks are editable inline after generation. This reflects real internal workflows where AI-generated drafts are reviewed and refined by humans before being finalized.

Edits are handled at the presentation layer without mutating the original generation logic, maintaining a clean separation of concerns.

---

## Project Structure

```
src/
├── components/
│   ├── InputSection.jsx
│   ├── GeneratedPage.jsx
│   ├── EditableBlock.jsx
│
├── logic/
│   └── contentGenerator.js
│
├── styles/
│   └── main.css
│
├── App.jsx
├── index.js
```

---

## How to Run the Project

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm start
   ```

3. Open the application in your browser at:

   ```
   http://localhost:3000
   ```

---

## Notes

* This project intentionally avoids heavy UI frameworks and animations to keep the focus on logic and clarity.
* The content generation layer is honest and explainable by design.
* The UI reflects a realistic internal company tool rather than a marketing website.

---

## Summary

QuickLaunch demonstrates how AI-assisted content drafting can be integrated into internal tools in a practical, controlled, and human-centric way. The emphasis is on clean execution, clear architecture, and real-world usability rather than flash or overengineering.
