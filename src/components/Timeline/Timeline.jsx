import { timelineEvents } from "../../data/timeline";
import styles from "./Timeline.module.css";

export default function Timeline() {
  return (
    <section className={styles.section}>
      <div className={`${styles.header} reveal`}>
        <h2 className={styles.title}>📅 历史大事件</h2>
        <span className={styles.titleEn}>Major Events</span>
      </div>
      <div className={`${styles.timeline} reveal`}>
        {timelineEvents.map((e) => (
          <div key={e.year} className={styles.item}>
            <div className={styles.dot} />
            <div className={styles.card}>
              <div className={styles.year}>{e.year}</div>
              <div className={styles.event}>
                {e.event} <span>{e.emoji}</span>
              </div>
              <div className={styles.desc}>{e.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
