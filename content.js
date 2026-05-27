(() => {
  if (document.getElementById("free-video-btn")) return;

  const btn = document.createElement("div");
  btn.id = "free-video-btn";
  btn.textContent = "免费观看";
  Object.assign(btn.style, {
    position: "fixed",
    bottom: "80px",
    right: "24px",
    zIndex: "2147483647",
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#fff",
    background: "linear-gradient(135deg, #ff4e50, #f9d423)",
    borderRadius: "28px",
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(255,78,80,0.45)",
    userSelect: "none",
    transition: "transform 0.15s, box-shadow 0.15s",
  });

  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.08)";
    btn.style.boxShadow = "0 6px 20px rgba(255,78,80,0.6)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
    btn.style.boxShadow = "0 4px 14px rgba(255,78,80,0.45)";
  });

  btn.addEventListener("click", () => {
    const currentUrl = encodeURIComponent(window.location.href);
    window.open("http://127.0.0.1:5000/player?url=" + currentUrl, "_blank");
  });

  document.body.appendChild(btn);
})();
