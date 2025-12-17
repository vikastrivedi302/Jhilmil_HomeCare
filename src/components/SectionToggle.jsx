function SectionToggle({
  showSkills,
  setShowSkills,
  showSummary,
  setShowSummary,
}) {
  return (
    <div className="section-toggle">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={showSkills}
          onChange={() => setShowSkills(!showSkills)}
        />
        <span>Skills</span>
      </label>

      <label className="checkbox">
        <input
          type="checkbox"
          checked={showSummary}
          onChange={() => setShowSummary(!showSummary)}
        />
        <span>Summary</span>
      </label>
    </div>
  );
}

export default SectionToggle;
