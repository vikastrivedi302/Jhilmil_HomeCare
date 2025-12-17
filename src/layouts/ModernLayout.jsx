export default function ModernLayout({ resume }) {
  return (
    <div className="layout modern">
      <div className="title">
        <h2>{resume.name}</h2>
        <span>{resume.email}</span>
      </div>
      <div className="skills">
        {resume.skills.split(",").map((s, i) => (
          <span key={i} className="tag">{s.trim()}</span>
        ))}
      </div>
      <p>{resume.summary}</p>
    </div>
  );
}
