export default function ClassicLayout({ resume }) {
  return (
    <div className="layout classic">
      <h2>{resume.name}</h2>
      <p>{resume.email}</p>
      <h4>Skills</h4>
      <ul>
        {resume.skills.split(",").map((s, i) => <li key={i}>{s.trim()}</li>)}
      </ul>
      <p>{resume.summary}</p>
    </div>
  );
}
