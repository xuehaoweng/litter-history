import { cards } from "../../data/cards";
import StoryCard from "./StoryCard";
import styles from "./StoryGrid.module.css";

const FILTERS = [
  { label: "全部", value: "all" },
  { label: "秦朝 🏛️", value: "秦朝" },
  { label: "汉朝 🐲", value: "汉朝" },
  { label: "唐朝 🌸", value: "唐朝" },
  { label: "宋朝 📚", value: "宋朝" },
  { label: "明朝 ⛵", value: "明朝" },
  { label: "清朝 🎋", value: "清朝" },
];

export default function StoryGrid({
  searchQuery,
  dynastyFilter,
  onFilterChange,
  onOpen,
}) {
  const visible = cards.filter((c) => {
    const matchFilter = dynastyFilter === "all" || c.dynasty === dynastyFilter;
    const matchSearch =
      !searchQuery ||
      c.title.includes(searchQuery) ||
      c.dynasty.includes(searchQuery) ||
      c.excerpt.includes(searchQuery);
    return matchFilter && matchSearch;
  });

  return (
    <section id="stories" className={styles.section}>
      <div className={`${styles.header} reveal`}>
        <h2 className={styles.title}>📖 历史故事</h2>
        <span className={styles.titleEn}>History Stories</span>
        <a href="#" className={styles.more}>
          查看全部 →
        </a>
      </div>
      <div className={`${styles.filters} reveal`}>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`${styles.filterTag} ${dynastyFilter === f.value ? styles.active : ""}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className={styles.empty}>😢 没找到相关内容，换个词试试？</div>
      ) : (
        <div className={styles.grid}>
          {visible.map((card) => (
            <StoryCard key={card.id} card={card} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  );
}
