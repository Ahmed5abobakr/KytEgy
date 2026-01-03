import { useEffect } from "react";

export default function useScrollFade() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const onScroll = () => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight - 100) {
          el.classList.add("visible");
        }
      });
    };

    // شغّل مرة أول ما الصفحة تفتح
    onScroll();

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}
