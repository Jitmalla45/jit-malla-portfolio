import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const quotes = [
  { text: "If there is no struggle, there is no progress.", author: "Frederick Douglass" },
  { text: "Nothing in life is to be feared, it is only to be understood.", author: "Marie Curie" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Life is like riding a bicycle. To keep your balance, you must keep moving.", author: "Albert Einstein" },
];

export default function MotivationQuote() {
  const [quote] = useState(() => quotes[Math.floor(Math.random() * quotes.length)]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 10000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;
  return (
    <aside className="motivation-quote" aria-label="Motivational quote">
      <button type="button" onClick={() => setVisible(false)} aria-label="Dismiss quote"><X size={16} /></button>
      <span aria-hidden="true">“</span>
      <blockquote>{quote.text}</blockquote>
      <p>— {quote.author}</p>
    </aside>
  );
}
