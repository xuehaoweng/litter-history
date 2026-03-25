import styles from "./KnowledgeCards.module.css";

const INVENTIONS = [
  {
    id: "papermaking",
    icon: "📜",
    title: "造纸术",
    desc: "东汉蔡伦改良造纸术，让书写不再只是贵族的特权，知识得以广泛传播！",
    bg: "linear-gradient(135deg,#FFE8E8,#FFD6D6)",
    color: "#3D2014",
  },
  {
    id: "printing",
    icon: "🖨️",
    title: "印刷术",
    desc: "北宋毕昇发明活字印刷术，比欧洲早了400多年，是传播文化的革命！",
    bg: "linear-gradient(135deg,#E8FFE8,#D6F5D6)",
    color: "#1a4a1a",
  },
  {
    id: "compass",
    icon: "🧭",
    title: "指南针",
    desc: "指南针让船只能在茫茫大海中找到方向，帮助人类开始伟大的航海探索！",
    bg: "linear-gradient(135deg,#E8F0FF,#D6E4FF)",
    color: "#1a2a5e",
  },
  {
    id: "gunpowder",
    icon: "🎆",
    title: "火药",
    desc: "唐朝炼丹家意外发现火药，最初用于制作烟花爆竹，后来改变了世界战争！",
    bg: "linear-gradient(135deg,#FFF0E0,#FFE0CC)",
    color: "#5e2a00",
  },
];

export default function KnowledgeCards({ onOpen }) {
  return (
    <section className={styles.section}>
      <div className={`${styles.header} reveal`}>
        <h2 className={styles.title}>💡 四大发明</h2>
        <span className={styles.titleEn}>Four Great Inventions</span>
      </div>
      <div className={`${styles.grid} reveal`}>
        {INVENTIONS.map((inv, i) => (
          <div
            key={inv.id}
            className={styles.card}
            style={{
              background: inv.bg,
              color: inv.color,
              "--delay": `${i * 0.5}s`,
            }}
            onClick={() => onOpen(inv.id)}
          >
            <span className={styles.icon}>{inv.icon}</span>
            <div className={styles.cardTitle}>{inv.title}</div>
            <p className={styles.desc}>{inv.desc}</p>
            <span className={styles.corner}>{inv.icon}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
