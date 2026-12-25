"use client";
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { stages } from "./data";
export function Flow() {
  const [index, set] = useState(0);
  return (
    <MotionConfig reducedMotion="user">
      <div className="flow">
        {stages.map(([name], i) => (
          <button key={name} aria-pressed={index === i} onClick={() => set(i)}>
            {name}
            {index === i && <motion.i layoutId="signal" />}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <motion.div key={index} initial={{ y: 5 }} animate={{ y: 0 }}>
          <h3>{stages[index][1]}</h3>
          <p>{stages[index][2]}</p>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
