import { useRef } from "react";
import { dynasties } from "../../data/dynasties";
import styles from "./DynastyScroll.module.css";

export default function DynastyScroll({ activeFilter, onFilter }) {
  const outerRef = useRef(null);
  const drag = useRef({ down: false, startX: 0, scrollLeft: 0 });

  function onMouseDown(e) {
    drag.current = {
      down: true,
      startX: e.pageX - outerRef.current.offsetLeft,
      scrollLeft: outerRef.current.scrollLeft,
    };
  }
  function onMouseMove(e) {
    if (!drag.current.down) return;
    e.preventDefault();
    outerRef.current.scrollLeft =
      drag.current.scrollLeft -
      (e.pageX - outerRef.current.offsetLeft - drag.current.startX) * 1.5;
  }
  function stopDrag() {
    drag.current.down = false;
  }

  return (
    <div
      ref={outerRef}
      className={styles.outer}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
    >
      <div className={styles.track}>
        {dynasties.map((d) => (
          <div
            key={d.name}
            className={`${styles.card} ${activeFilter === d.name ? styles.active : ""}`}
            style={{ background: d.color, color: d.textColor }}
            onClick={() => onFilter(d.name)}
          >
            <span className={styles.icon}>{d.icon}</span>
            <span className={styles.name}>{d.name}</span>
            <span className={styles.years}>{d.years}</span>
            <span className={styles.tag}>{d.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
