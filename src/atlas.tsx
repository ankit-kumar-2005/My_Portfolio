"use client";
import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
export type Entry = {
  label: string;
  title?: string;
  body: string;
  icons?: { name: string; icon: React.ReactNode }[];
};
export function Atlas({ items }: { items: Entry[] }) {
  const [index, set] = useState(0);
  return (
    <MotionConfig reducedMotion="user">
      <div className="atlas">
        {items.map(({ label, title, body, icons }, i) => (
          <div className="entry" key={label}>
            <button
              aria-expanded={index === i}
              aria-controls={"panel" + i}
              onClick={() => set(i)}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {label}
            </button>
            <div id={"panel" + i} hidden={i !== index}>
              {i === index && (
                <motion.div
                  className="panel"
                  initial={false}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.42 }}
                >
                  {title && <small>{label}</small>}
                  <h3>{title ?? label}</h3>
                  {icons && (
                    <ul className="icons">
                      {icons.map(({ name, icon }, j) => (
                        <motion.li
                          key={name}
                          initial={{ y: 12 }}
                          animate={{ y: 0 }}
                          transition={{ delay: j * 0.06 }}
                        >
                          <span aria-hidden="true">{icon}</span>
                          {name}
                        </motion.li>
                      ))}
                    </ul>
                  )}
                  <p>{body}</p>
                </motion.div>
              )}
            </div>
          </div>
        ))}
      </div>
    </MotionConfig>
  );
}
