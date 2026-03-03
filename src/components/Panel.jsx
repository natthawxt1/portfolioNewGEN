import { NAV_ITEMS } from "../data/portfolioData";
import "../styles/panel.css";

export default function Panel({ activeKey, children }) {
  const current = NAV_ITEMS.find((n) => n.key === activeKey);

  return (
    <div key={activeKey} className="panel">
      <p className="panel-title">— {current?.label}</p>
      {children}
    </div>
  );
}
