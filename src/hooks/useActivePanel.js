import { useState } from "react";

export default function useActivePanel(defaultPanel = "about") {
  const [active, setActive] = useState(defaultPanel);
  return { active, setActive };
}
