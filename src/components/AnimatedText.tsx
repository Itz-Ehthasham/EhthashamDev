import { useScroll, useTransform, motion } from "framer-motion"
import { useRef } from "react"

interface AnimatedTextProps {
  text: string
  className?: string
  style?: React.CSSProperties
}

export default function AnimatedText({ text, className = "", style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  })

  return (
    <p ref={ref} className={className} style={style}>
      {text.split("").map((char, i) => (
        <CharSpan
          key={i}
          char={char}
          index={i}
          total={text.length}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </p>
  )
}

import type { MotionValue } from "framer-motion"

function CharSpan({
  char,
  index,
  total,
  scrollYProgress,
}: {
  char: string
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}) {
  const opacity = useTransform(
    scrollYProgress,
    [index / total, (index + 1) / total],
    [0.2, 1]
  )
  const display = char === " " ? "\u00A0" : char

  return (
    <span className="relative inline-block">
      <span className="invisible">{display}</span>
      <motion.span
        className="absolute inset-0"
        style={{ opacity }}
      >
        {display}
      </motion.span>
    </span>
  )
}
