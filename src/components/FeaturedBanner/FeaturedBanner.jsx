import styles from "./FeaturedBanner.module.css";

export default function FeaturedBanner({ onOpen }) {
  return (
    <div className={styles.wrap}>
      <div
        className={styles.banner}
        onClick={() => onOpen("wall")}
        style={{ background: "linear-gradient(135deg, #FF3B3B, #FF8C42)" }}
      >
        <div className={styles.content}>
          <div className={styles.tag}>🔥 本周精选</div>
          <div className={styles.title}>万里长城是怎么建成的？</div>
          <p className={styles.desc}>
            两千多年前，无数工人用双手建造了这条蜿蜒万里的城墙，它是世界上最伟大的建筑之一！
          </p>
        </div>
        <div className={styles.emoji}>🏯</div>
      </div>
    </div>
  );
}
