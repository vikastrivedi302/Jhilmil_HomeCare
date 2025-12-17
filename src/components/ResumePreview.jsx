export default function ResumePreview({
  resume,
  showSkills,
  showSummary,
  layout,
}) {
  const skills = resume.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className={`card preview-card ${layout}`}>
      <h2>{resume.name || "Your Name"}</h2>
      <p className="email">{resume.email}</p>

      {showSkills && skills.length > 0 && (
        <>
          <h3>Skills</h3>
          <ul className="skills">
            {skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </>
      )}

      {showSummary && resume.summary && (
        <>
          <h3>Profile</h3>
          <p>{resume.summary}</p>
        </>
      )}
    </div>
  );
}
