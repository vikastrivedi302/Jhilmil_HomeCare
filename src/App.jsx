import { useEffect, useState, Suspense } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import ThemeToggle from "./components/ThemeToggle";
import "./index.css";

const defaultResume = {
  name: "",
  email: "",
  skills: "",
  summary: "",
};

export default function App() {
  const [resume, setResume] = useState(defaultResume);
  const [showSkills, setShowSkills] = useState(true);
  const [showSummary, setShowSummary] = useState(true);
  const [layout, setLayout] = useState("classic"); // classic | modern | card
  const [theme, setTheme] = useState("dark");

  // 🔹 Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("resume-app"));
    if (saved) {
      setResume(saved.resume);
      setShowSkills(saved.showSkills);
      setShowSummary(saved.showSummary);
      setLayout(saved.layout);
      setTheme(saved.theme);
    }
  }, []);

  // 🔹 Save to localStorage
  useEffect(() => {
    localStorage.setItem(
      "resume-app",
      JSON.stringify({ resume, showSkills, showSummary, layout, theme })
    );
  }, [resume, showSkills, showSummary, layout, theme]);

  // 🔹 Reset
  const resetResume = () => {
    if (window.confirm("Reset resume data?")) {
      setResume(defaultResume);
      setShowSkills(true);
      setShowSummary(true);
      setLayout("classic");
    }
  };

  return (
    <div className={`app ${theme}`}>
      <header className="header">
        <h1>Smart Resume Snapshot</h1>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </header>

      {/* Layout Switch */}
      <div className="layout-switch">
        {["classic", "modern", "card"].map((l) => (
          <button
            key={l}
            className={layout === l ? "active" : ""}
            onClick={() => setLayout(l)}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Toggles */}
      <div className="toggles">
        <label>
          <input
            type="checkbox"
            checked={showSkills}
            onChange={() => setShowSkills(!showSkills)}
          />
          Skills
        </label>

        <label>
          <input
            type="checkbox"
            checked={showSummary}
            onChange={() => setShowSummary(!showSummary)}
          />
          Summary
        </label>
      </div>

      {/* FIXED GRID – SAME FOR ALL LAYOUTS */}
      <div className="main-grid">
        <ResumeForm resume={resume} setResume={setResume} reset={resetResume} />

        <Suspense fallback={<div className="card">Loading Preview...</div>}>
          <ResumePreview
            resume={resume}
            showSkills={showSkills}
            showSummary={showSummary}
            layout={layout}
          />
        </Suspense>
      </div>
    </div>
  );
}
