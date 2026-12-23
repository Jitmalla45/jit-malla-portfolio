import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const quotes = [
  { text: "If there is no struggle, there is no progress.", author: "Frederick Douglass" },
  { text: "It always seems impossible until it is done.", author: "Nelson Mandela" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "It is never too late to be what you might have been.", author: "George Eliot" },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "What we know is a drop, what we don’t know is an ocean.", author: "Isaac Newton" },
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
