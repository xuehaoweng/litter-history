import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleInput(e) {
    setQuery(e.target.value);
    onSearch(e.target.value);
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <span>🏯</span> 小小史学家
      </div>
      <div className={styles.links}>
        {[
          ["朝代", "dynasties"],
          ["故事", "stories"],
          ["人物", "figures"],
          ["答题", "quiz"],
        ].map(([label, id]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </div>
      <div className={styles.search}>
        <span>🔍</span>
        <input
          value={query}
          onChange={handleInput}
          placeholder="搜索历史…"
          aria-label="搜索"
        />
      </div>
    </nav>
  );
}
