import { useState } from "react";
import InputSection from "./components/InputSection";
import GeneratedPage from "./components/GeneratedPage";
import "./styles/main.css";

function App() {
  const [generatedContent, setGeneratedContent] = useState(null);

  const handleGenerate = (content) => {
    setGeneratedContent(content);
  };

  return (
    <div className="app-container">
      <InputSection onGenerate={handleGenerate} />

      {generatedContent && (
        <GeneratedPage content={generatedContent} />
      )}
    </div>
  );
}

export default App;
