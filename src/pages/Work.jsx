import { PROJECTS } from "../data/portfolioData";
import ProjectFolder from "../components/ProjectFolder";

const P = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const ICONS = [
  <svg {...P}><path d="M4 20.5V6l7-3v17.5M11 8h9v12.5M2.5 20.5h19M7 9h1M7 13h1M7 17h1M14.5 12h2M14.5 16h2" /></svg>, // building
  <svg {...P}><path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18" /></svg>,                  // bank
  <svg {...P}><path d="M4 19.5V5M4 19.5h16M8 16v-4M12 16V8M16 16v-6" /></svg>,                                     // chart
  <svg {...P}><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></svg>,          // box
];
// One graphite tone for every folder (Apple-dark look)
const COLOR = "#3a3a40";

export default function Work() {
  return (
    <div className="folders">
      {PROJECTS.map((p, i) => <ProjectFolder key={p.name} project={p} color={COLOR} icon={ICONS[i % ICONS.length]} />)}
    </div>
  );
}
