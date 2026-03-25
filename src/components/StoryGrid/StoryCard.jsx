import { useState } from "react";
import { spawnConfetti } from "../../utils/confetti";
import styles from "./StoryGrid.module.css";

export default function StoryCard({ card, onOpen }) {
  const [liked, setLiked] = useState(false);

  function handleLike(e) {
    e.stopPropagation();
    setLiked((l) => !l);
    if (!liked) spawnConfetti(e.clientX, e.clientY);
  }

  return (
    <div className={styles.card} onClick={() => onOpen(card.id)}>
      <div className={styles.cardImg}>
        <div
          className={`${styles.imgInner} ${card.tall ? styles.tall : styles.short}`}
          style={{ background: card.color }}
        >
          {card.icon}
        </div>
        <div
          className={styles.dynastyBadge}
          style={{ background: card.badgeColor }}
        >
          {card.dynasty}
        </div>
        <button
          className={`${styles.like} ${liked ? styles.liked : ""}`}
          onClick={handleLike}
          aria-label={liked ? "取消点赞" : "点赞"}
        >
          {liked ? "❤️" : "🤍"}
        </button>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardTitle}>{card.title}</div>
        <div className={styles.cardExcerpt}>{card.excerpt}</div>
      </div>
      <div className={styles.cardFooter}>
        <div className={styles.author}>
          <span className={styles.avatar} style={{ background: card.color }}>
            {card.authorEmoji}
          </span>
          {card.author}
        </div>
        <div className={styles.stats}>
          <span>
            🤍{" "}
            {card.likes >= 1000
              ? (card.likes / 1000).toFixed(1) + "k"
              : card.likes}
          </span>
          <span>
            👁{" "}
            {card.views >= 1000
              ? (card.views / 1000).toFixed(1) + "k"
              : card.views}
          </span>
        </div>
      </div>
    </div>
  );
}
