function GeneratedPage({ content }) {
  if (!content) return null;

  return (
    <div className="card output-card">
      <h2>{content.title}</h2>
      <p>{content.intro}</p>

      <h4>Sections</h4>
      <ul>
        {content.sections.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default GeneratedPage;
