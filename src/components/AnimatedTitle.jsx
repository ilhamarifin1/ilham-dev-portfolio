
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function AnimatedTitle({ text, className = "" }) {
  const titleRef = useRef(null);

  useEffect(() => {
    const title = titleRef.current;

    if (!title) return;

    const ctx = gsap.context(() => {
      const words = title.querySelectorAll(".animated-word");

      gsap.fromTo(
        words,
        {
          opacity: 0,
          y: 35,
          rotateX: -60,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: title,
            start: "top 85%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, title);

    return () => ctx.revert();
  }, [text]);

  return (
    <h2 ref={titleRef} className={className}>
      {text.split(" ").map((word, index) => (
        <span
          className="animated-word"
          key={index}
          style={{
            display: "inline-block",
            marginRight: "0.25em",
          }}
        >
          {word}
        </span>
      ))}
    </h2>
  );
}

export default AnimatedTitle;
