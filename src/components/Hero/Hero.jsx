import styles from "./Hero.module.css";

const DECOS = ["🐉", "⚔️", "🏮", "📜", "🪭", "🥁"];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.pattern} />
      {DECOS.map((d, i) => (
        <span key={i} className={styles.deco} style={{ "--i": i }}>
          {d}
        </span>
      ))}
      <div className={styles.content}>
        <div className={styles.badge}>✨ 专为小朋友设计</div>
        <h1 className={styles.title}>
          探索<em>五千年</em>
          <br />
          中国历史！
        </h1>
        <p className={styles.sub}>
          跟着我们一起穿越时空，
          <br />
          认识皇帝、将军、诗人，了解古老中国的奥秘！
        </p>
        <div className={styles.buttons}>
          <button
            className={styles.btnPrimary}
            onClick={() =>
              document
                .getElementById("stories")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            🚀 开始探索
          </button>
          <button
            className={styles.btnSecondary}
            onClick={() =>
              document
                .getElementById("quiz")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            🎯 参加答题
          </button>
        </div>
      </div>
      <div className={styles.stats}>
        {[
          ["24", "个朝代"],
          ["100+", "个故事"],
          ["50+", "位历史人物"],
          ["🎮", "互动答题"],
        ].map(([num, label]) => (
          <div key={label} className={styles.statPill}>
            <span className={styles.num}>{num}</span> {label}
          </div>
        ))}
      </div>
    </section>
  );
}
