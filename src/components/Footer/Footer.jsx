import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>🏯 小小史学家</div>
      <p className={styles.desc}>让每个孩子都爱上中国历史</p>
      <div className={styles.links}>
        <a href="#dynasties">朝代</a>
        <a href="#stories">故事</a>
        <a href="#figures">人物</a>
        <a href="#quiz">答题</a>
      </div>
      <p className={styles.copy}>© 2025 小小史学家 · 专为小朋友设计</p>
    </footer>
  );
}
