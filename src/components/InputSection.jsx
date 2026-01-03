import { useState } from "react";

function InputSection({ onGenerate }) {
  const [prompt, setPrompt] = useState("");
  const [context, setContext] = useState("HR");
  const [tone, setTone] = useState("Professional");

  const handleGenerate = () => {
    onGenerate({
      prompt,
      context,
      tone,
    });
  };

  return (
    <div className="card">
      <div className="field-group">
        <label>Use case</label>
        <select value={context} onChange={(e) => setContext(e.target.value)}>
          <option>HR</option>
          <option>Marketing</option>
          <option>Engineering</option>
          <option>Leadership</option>
        </select>
      </div>

      <div className="field-group">
        <label>Tone</label>
        <select value={tone} onChange={(e) => setTone(e.target.value)}>
          <option>Professional</option>
          <option>Friendly</option>
          <option>Concise</option>
          <option>Executive</option>
        </select>
      </div>

      <div className="field-group">
        <label>Draft prompt</label>
        <textarea
          rows={4}
          placeholder="Example: Internal onboarding page for new hires"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
      </div>

      <button onClick={handleGenerate}>Generate draft</button>
    </div>
  );
}

export default InputSection;
