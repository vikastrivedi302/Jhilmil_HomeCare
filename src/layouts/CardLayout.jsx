export default function CardLayout({ resume }) {
  return (
    <div className="layout card-layout">
      {resume.photo && <img src={resume.photo} alt="profile" />}
      <h2>{resume.name}</h2>
      <p>{resume.email}</p>
      <p>{resume.summary}</p>
    </div>
  );
}
