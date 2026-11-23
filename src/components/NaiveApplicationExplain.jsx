export function NaiveApplicationExplain({ explain, preview }) {
  return (
    <div className="naive-explain">
      {preview?.src ? (
        <figure className="naive-explain-figure">
          <div className="portfolio-modal-figure-frame">
            <img src={preview.src} alt={preview.alt ?? ""} />
          </div>
        </figure>
      ) : null}
      <div className="naive-explain-copy">
      {explain.lead?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {explain.sections?.map((section) => (
        <section key={section.id} className="naive-explain-section">
          <h3 className="portfolio-modal-section-title">{section.title}</h3>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.formula ? <p className="naive-explain-formula">{section.formula}</p> : null}
          {section.table ? (
            <div className="naive-explain-table-wrap">
              <table className="naive-explain-table">
                <thead>
                  <tr>
                    {section.table.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {section.sources?.map((source) => (
            <p key={source.lead}>
              <strong>{source.lead}</strong> {source.body}{" "}
              {source.href ? (
                <a href={source.href} target="_blank" rel="noreferrer">
                  {source.label}
                </a>
              ) : null}
              {source.links?.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? " " : ""}
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                  {index < source.links.length - 1 ? "," : ""}
                </span>
              ))}
            </p>
          ))}
          {section.after?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
      </div>
    </div>
  );
}
