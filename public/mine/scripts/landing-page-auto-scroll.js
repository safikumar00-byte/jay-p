(() => {
  if (window.self === window.top) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const scrollRoot = document.scrollingElement || document.documentElement;
  const viewportStyles = document.createElement("style");
  const interactionPause = 8000;
  let autoScrollEnabled = !reducedMotion;
  let direction = 1;
  let lastFrameTime = 0;
  let pauseUntil = performance.now() + 1400;
  let animationFrame = 0;

  viewportStyles.textContent = `
    html,
    body {
      box-sizing: border-box !important;
      width: 100% !important;
      max-width: 100vw !important;
      overflow-x: hidden !important;
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }

    *,
    *::before,
    *::after {
      scrollbar-width: none !important;
      -ms-overflow-style: none !important;
    }

    html::-webkit-scrollbar,
    body::-webkit-scrollbar,
    *::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
  `;
  document.head.append(viewportStyles);

  document.documentElement.style.scrollBehavior = "auto";
  if (document.body) document.body.style.scrollBehavior = "auto";

  const pauseForInteraction = () => {
    pauseUntil = performance.now() + interactionPause;
  };

  const stop = () => {
    if (!animationFrame) return;
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  };

  const animate = (time) => {
    animationFrame = 0;
    if (!autoScrollEnabled || document.visibilityState === "hidden") return;

    const elapsed = lastFrameTime
      ? Math.min(time - lastFrameTime, 50)
      : 16;
    lastFrameTime = time;
    const maxScroll = Math.max(
      0,
      scrollRoot.scrollHeight - document.documentElement.clientHeight,
    );

    if (maxScroll > 8 && time >= pauseUntil) {
      const currentScroll = scrollRoot.scrollTop;
      if (direction > 0 && currentScroll >= maxScroll - 1) {
        direction = -1;
        pauseUntil = time + 1200;
      } else if (direction < 0 && currentScroll <= 1) {
        direction = 1;
        pauseUntil = time + 1200;
      } else {
        scrollRoot.scrollTop = Math.max(
          0,
          Math.min(maxScroll, currentScroll + direction * elapsed * 0.07),
        );
      }
    }

    animationFrame = requestAnimationFrame(animate);
  };

  const start = () => {
    if (autoScrollEnabled && !animationFrame) {
      animationFrame = requestAnimationFrame(animate);
    }
  };

  for (const eventName of ["pointerdown", "touchstart", "wheel", "keydown"]) {
    window.addEventListener(eventName, pauseForInteraction, { passive: true });
  }

  window.addEventListener("message", (event) => {
    if (event.data?.type !== "portfolio:landing-auto-scroll") return;

    autoScrollEnabled = Boolean(event.data.enabled);
    lastFrameTime = 0;
    if (autoScrollEnabled) {
      pauseUntil = 0;
      start();
    } else {
      stop();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      stop();
    } else {
      lastFrameTime = 0;
      start();
    }
  });

  start();
})();
