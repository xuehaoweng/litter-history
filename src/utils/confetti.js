// Not a React hook — just a DOM helper. No use* naming.
export function spawnConfetti(x, y) {
  const colors = [
    "#FF3B3B",
    "#FFB820",
    "#FF85A1",
    "#00C9B1",
    "#9B5DE5",
    "#FF8C42",
  ];
  for (let i = 0; i < 24; i++) {
    const el = document.createElement("div");
    Object.assign(el.style, {
      position: "fixed",
      left: `${x + (Math.random() - 0.5) * 160}px`,
      top: `${y}px`,
      width: `${6 + Math.random() * 8}px`,
      height: `${6 + Math.random() * 8}px`,
      background: colors[Math.floor(Math.random() * colors.length)],
      borderRadius: Math.random() > 0.5 ? "50%" : "2px",
      pointerEvents: "none",
      zIndex: "9998",
      animation: `confettiFall ${1 + Math.random()}s ease-out ${Math.random() * 0.3}s forwards`,
    });
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}
