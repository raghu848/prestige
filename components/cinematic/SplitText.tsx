'use client'

import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'

function Letter({ char, progress, start, end }: { char: string; progress: MotionValue<number>; start: number; end: number }) {
  const opacity = useTransform(progress, [start, end], [0.08, 1])
  const y = useTransform(progress, [start, end], [28, 0])
  return <motion.span className="inline-block" style={{ opacity, y }}>{char}</motion.span>
}

/** Text whose letters settle into place as `progress` moves through `range`. */
export default function SplitText({ text, progress, range }: { text: string; progress: MotionValue<number>; range: [number, number] }) {
  const reduced = useReducedMotion()
  if (reduced) return <>{text}</>

  const [from, to] = range
  const step = (to - from) / text.length
  let index = 0

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((char) => {
                const start = from + step * index++
                return <Letter key={start} char={char} progress={progress} start={start} end={Math.min(start + step * 8, to)} />
              })}
            </span>{' '}
          </span>
        ))}
      </span>
    </>
  )
}
