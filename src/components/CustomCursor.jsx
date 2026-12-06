
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";

function CustomCursor() {
  const [hovered, setHovered] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, {
    stiffness: 300,
    damping: 25,
  });

  const springY = useSpring(cursorY, {
    stiffness: 300,
    damping: 25,
  });

  useEffect(() => {
    const moveCursor = (event) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    const handleMouseOver = (event) => {
      setHovered(
        Boolean(
          event.target.closest("a, button, input, textarea, select")
        )
      );
    };

    const handleMouseOut = (event) => {
      if (
        event.relatedTarget &&
        event.relatedTarget.closest("a, button, input, textarea, select")
      ) {
        return;
      }

      setHovered(false);
    };

    window.addEventListener("pointermove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="custom-cursor"
      style={{
        left: springX,
        top: springY,
      }}
      animate={{
        scale: hovered ? 1.7 : 1,
        backgroundColor: hovered
          ? "rgba(197, 143, 152, 0.15)"
          : "rgba(197, 143, 152, 0)",
      }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
    >
      <div className="cursor-dot"></div>
    </motion.div>
  );
}

export default CustomCursor;
