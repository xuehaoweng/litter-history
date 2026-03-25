import { useState } from "react";
import { spawnConfetti } from "../../utils/confetti";
import { quizzes } from "../../data/quizzes";
import styles from "./Quiz.module.css";

const LABELS = ["A", "B", "C", "D"];

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);

  const q = quizzes[index % quizzes.length];

  function answer(i) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correct)
      spawnConfetti(window.innerWidth / 2, window.innerHeight / 2);
  }

  function next() {
    setIndex((i) => i + 1);
    setSelected(null);
  }

  return (
    <section id="quiz" className={styles.section}>
      <div className={`${styles.header} reveal`}>
        <h2 className={styles.title}>🎯 每日一题</h2>
        <span className={styles.titleEn}>Daily Quiz</span>
      </div>
      <div className={`${styles.quizBox} reveal`}>
        <div className={styles.topRow}>
          <span className={styles.quizTitle}>每日一题</span>
          <span className={styles.counter}>
            第 {(index % quizzes.length) + 1}/{quizzes.length} 题
          </span>
        </div>
        <div className={styles.progressOuter}>
          <div
            className={styles.progressInner}
            style={{
              width: `${(((index % quizzes.length) + 1) / quizzes.length) * 100}%`,
            }}
          />
        </div>
        <div className={styles.question}>🤔 {q.question}</div>
        <div className={styles.options}>
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={[
                styles.option,
                selected !== null && i === q.correct ? styles.correct : "",
                selected !== null && selected !== q.correct && selected === i
                  ? styles.wrong
                  : "",
              ].join(" ")}
              onClick={() => answer(i)}
            >
              <span className={styles.optLabel}>{LABELS[i]}</span>
              {opt}
            </button>
          ))}
        </div>
        {selected !== null && (
          <div
            className={`${styles.feedback} ${selected === q.correct ? styles.correctFb : styles.wrongFb}`}
          >
            {selected === q.correct
              ? `✅ ${q.explanation}`
              : `❌ ${q.wrongMsg}`}
          </div>
        )}
        <div className={styles.nextRow}>
          <button className={styles.nextBtn} onClick={next}>
            下一题 →
          </button>
        </div>
      </div>
    </section>
  );
}
