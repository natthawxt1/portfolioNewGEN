import Bento from "../components/Bento";

const ITEMS = [
  { label: "Code", title: "GitHub", desc: "Projects and coursework: React, Node.js, PostgreSQL, Docker.", href: "https://github.com/natthawxt1" },
  { label: "Career", title: "LinkedIn", desc: "linkedin.com/in/natthawat-inthasuwan", href: "https://www.linkedin.com/in/natthawat-inthasuwan" },
  { label: "Contact", title: "Email", desc: "natthawxt1@gmail.com", href: "mailto:natthawxt1@gmail.com" },
  { label: "Design", title: "Figma – Smart Condo", desc: "Resident, admin and repair team screens.", href: "https://www.figma.com/design/fyCqWzJBuPFBb1zvEIXpJD/New-condo" },
  { label: "Live", title: "WMS Web App", desc: "des422-wms.netlify.app", href: "https://des422-wms.netlify.app" },
];

export default function Links() { return <Bento items={ITEMS} layout="links" />; }
