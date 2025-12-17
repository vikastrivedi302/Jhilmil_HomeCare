export default function ResumeForm({ resume, setResume, reset }) {
  const handleChange = (e) => {
    setResume({ ...resume, [e.target.name]: e.target.value });
  };

  return (
    <div className="card form-card">
      <h2>Resume Details</h2>

      <input
        name="name"
        placeholder="Full Name"
        value={resume.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={resume.email}
        onChange={handleChange}
      />

      <input
        name="skills"
        placeholder="Skills (comma separated)"
        value={resume.skills}
        onChange={handleChange}
      />

      <textarea
        name="summary"
        placeholder="Profile Summary (max 200 characters)"
        value={resume.summary}
        maxLength={200}
        onChange={handleChange}
      />

      <div className="char-count">
        {resume.summary.length} / 200
      </div>

      <button className="reset-btn" onClick={reset}>
        Reset Resume
      </button>
    </div>
  );
}
