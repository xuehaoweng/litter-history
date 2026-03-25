import { figures } from "../../data/figures";
import styles from "./Figures.module.css";

export default function Figures({ onOpen }) {
  return (
    <section id="figures" className={styles.section}>
      <div className={`${styles.header} reveal`}>
        <h2 className={styles.title}>👑 历史人物</h2>
        <span className={styles.titleEn}>Historical Figures</span>
      </div>
      <div className={`${styles.grid} reveal`}>
        {figures.map((f) => (
          <div
            key={f.id}
            className={styles.card}
            style={{ "--figure-color": f.color }}
            onClick={() => onOpen(f.id)}
          >
            <div
              className={styles.avatar}
              style={{ background: f.avatarColor }}
            >
              {f.emoji}
            </div>
            <div className={styles.name}>{f.name}</div>
            <div className={styles.figTitle}>{f.title}</div>
            <div className={styles.tags}>
              {f.tags.map((t) => (
                <span key={t} className={styles.tag}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
