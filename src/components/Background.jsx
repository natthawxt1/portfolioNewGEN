import { useEffect, useState, useMemo } from "react";
import "../styles/background.css";

const names = ["Natthawat", "Natthawxt", "Hire-me", "Auto"];

export default function Background() {
  const [nameIndex, setNameIndex] = useState(0);

  // สุ่มแต่ครั้งเดียวตอนโหลด
  const columns = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: i * 7,
      duration: 6 + Math.random() * 2
    }));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setNameIndex(prev => {
        let next;
        do {
          next = Math.floor(Math.random() * names.length);
        } while (next === prev);
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="matrix-bg">
      {columns.map(col => (
        <div
          key={col.id}
          className="matrix-column"
          style={{
            left: `${col.left}%`,
            animationDuration: `${col.duration}s`
          }}
        >
          {names[nameIndex].split("").map((char, j) => (
            <div key={j}>{char}</div>
          ))}
        </div>
      ))}
    </div>
  );
}