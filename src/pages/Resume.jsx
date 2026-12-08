const FILE = "./Natthawat_Inthasuwan_Resume.pdf";

export default function Resume() {
  return (
    <div className="resume">
      <p className="resume-note">One page. Updated December 2026.</p>
      <div className="resume-actions">
        <a className="resume-btn" href={FILE} target="_blank" rel="noreferrer">Open resume</a>
        <a className="resume-btn ghost" href={FILE} download>Download PDF</a>
      </div>
      <object className="resume-view" data={FILE} type="application/pdf" aria-label="Resume preview">
        <p className="resume-note">Preview not supported here. Use “Open resume”.</p>
      </object>
    </div>
  );
}
