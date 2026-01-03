import { useState } from "react";
import InputSection from "./components/InputSection";
import GeneratedPage from "./components/GeneratedPage";
import "./style/main.css";

function App() {
  const [generatedContent, setGeneratedContent] = useState("");

const handleGenerate = ({ prompt, context, tone }) => {
  const sectionMap = {
    HR: [
      "Welcome message from HR",
      "Company culture and values",
      "Employee policies and compliance",
      "Benefits and payroll overview",
      "First-week onboarding checklist",
      "HR contacts and support channels",
    ],
    Engineering: [
      "Team and system overview",
      "Development environment setup",
      "Code repository access",
      "CI/CD and deployment workflow",
      "Engineering standards and best practices",
      "Technical support and escalation",
    ],
    Marketing: [
      "Product positioning overview",
      "Target audience and messaging",
      "Brand guidelines",
      "Campaign launch checklist",
      "Performance metrics and tracking",
      "Marketing tools and access",
    ],
    Leadership: [
      "Business context and objectives",
      "Quarterly priorities",
      "Key performance indicators",
      "Cross-team alignment expectations",
      "Decision-making framework",
      "Next steps and ownership",
    ],
  };

  const introToneMap = {
    Professional: "clear and professional",
    Friendly: "approachable and collaborative",
    Concise: "brief and to the point",
    Executive: "strategic and outcome-driven",
  };

  const generatedDraft = {
    title: `${context} Draft`,
    intro: `This document outlines ${prompt.toLowerCase()} written in a ${introToneMap[tone]} tone.`,
    sections: sectionMap[context],
  };

  setGeneratedContent(generatedDraft);
};



  return (
    <div className="app-container">
      <header className="app-header">
        <h1>QuickLaunch</h1>
        <p>Internal tool for drafting launch-ready content.</p>
      </header>

      <InputSection onGenerate={handleGenerate} />
      <GeneratedPage content={generatedContent} />
    </div>
  );
}

export default App;
