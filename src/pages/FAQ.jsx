import Bento from "../components/Bento";
import { FAQS } from "../data/portfolioData";

const LABELS = ["Looking for", "In a team", "Code", "Tools"];

export default function FAQ() {
  return <Bento layout="faq" items={FAQS.map(({ q, a }, i) => ({ label: LABELS[i] || "FAQ", title: q, desc: a }))} />;
}
