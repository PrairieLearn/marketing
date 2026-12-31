import React, { useState } from "react";
import classNames from "classnames";

import { ScoutIcon } from "./ScoutHeroMascot";
import styles from "./ScoutBlogVisuals.module.scss";

/**
 * Demo video near the top of the post.
 */
export function ScoutVideo() {
  return (
    <video
      className={styles.video}
      autoPlay
      muted
      loop
      playsInline
      controls
      poster="/blog/media/scout-demo-poster.jpg"
      aria-label="Demo: Scout turns a PDF of a paper exam into a randomized PrairieLearn exam, explains how the last quiz went, and sets up next semester"
    >
      <source type="video/mp4" src="/blog/media/scout-demo.mp4" />
    </video>
  );
}

const QUESTION_VARIANTS = [
  { variant: 1, mass: 12, stiffness: 48, coils: 6, wireWidth: 1.9 },
  { variant: 2, mass: 4, stiffness: 100, coils: 4, wireWidth: 3.4 },
  { variant: 3, mass: 20, stiffness: 20, coils: 9, wireWidth: 1.1 },
];

const QUIZ_SCORES = [88, 84, 81, 61, 83];
const LOWEST_SCORE = Math.min(...QUIZ_SCORES);

const ISSUES = [
  {
    title: "Question 2: Variant 3 fails to render",
    detail: "8 students reported this",
    fixReady: true,
  },
  {
    title: "Question 5: Rejects a valid answer",
    detail: "1 student reported this",
    fixReady: true,
  },
  {
    title: "3 other reports",
    detail: "I couldn\u2019t find a clear fix for these",
    fixReady: false,
  },
];

const DUE_DATES = [
  { name: "Homework 1", fall: "Sep 4", spring: "Jan 29" },
  { name: "Midterm 1", fall: "Oct 2", spring: "Feb 26" },
  {
    name: "Homework 6",
    fall: "Oct 23",
    spring: "Mar 26",
    note: "Moved for spring break",
  },
];

const WALL_X = 8;
const BLOCK_X = 110;
const FLOOR_Y = 76;

/** A heavier block is bigger, and a stiffer spring has thicker wire and fewer coils. */
function SpringFigure({
  mass,
  stiffness,
  coils,
  wireWidth,
}: {
  mass: number;
  stiffness: number;
  coils: number;
  wireWidth: number;
}) {
  const blockSize = 12 + 12.5 * Math.sqrt(mass);
  const springY = FLOOR_Y - Math.max(blockSize / 2, 17);
  const coilStartX = WALL_X + 12;
  const coilEndX = BLOCK_X - 12;
  const halfCoilWidth = (coilEndX - coilStartX) / (coils * 2);
  const springPoints = [
    [WALL_X, springY],
    [coilStartX, springY],
    ...Array.from({ length: coils * 2 }, (_, i) => [
      coilStartX + halfCoilWidth * (i + 0.5),
      springY + (i % 2 === 0 ? -10 : 10),
    ]),
    [coilEndX, springY],
    [BLOCK_X, springY],
  ]
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");

  return (
    <svg
      viewBox="0 0 194 82"
      className={styles.springSvg}
      role="img"
      aria-label={`Block of mass ${mass} kg attached to a spring of stiffness ${stiffness} N/m`}
    >
      {/* Wall & floor */}
      <polyline
        points={`${WALL_X},10 ${WALL_X},${FLOOR_Y} 186,${FLOOR_Y}`}
        fill="none"
        stroke="var(--bs-secondary)"
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <polyline
        points={springPoints}
        fill="none"
        stroke="var(--bs-secondary)"
        strokeWidth={wireWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <text
        x={(WALL_X + BLOCK_X) / 2}
        y={(springY - 18).toFixed(1)}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        fill="var(--bs-primary)"
      >
        {stiffness} N/m
      </text>
      {/* Mass block */}
      <rect
        x={BLOCK_X}
        y={(FLOOR_Y - blockSize - 0.8).toFixed(1)}
        width={blockSize.toFixed(1)}
        height={blockSize.toFixed(1)}
        rx="4"
        fill="var(--bs-body-bg)"
        stroke="var(--bs-primary)"
        strokeWidth="1.6"
      />
      <text
        x={(BLOCK_X + blockSize / 2).toFixed(1)}
        y={(FLOOR_Y - blockSize / 2 + 3.4).toFixed(1)}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        fill="var(--bs-primary)"
      >
        {mass} kg
      </text>
    </svg>
  );
}

function RandomizedQuestion() {
  const [variantIdx, setVariantIdx] = useState(0);
  const { variant, ...figure } = QUESTION_VARIANTS[variantIdx];

  return (
    <>
      <div className={styles.outcomeHeader}>
        <span className={styles.outcomeTitle}>Question 1 of 5</span>
        <span className={styles.note} aria-live="polite">
          Variant {variant}
        </span>
      </div>
      <div className="mt-2">
        A <span className={styles.highlight}>{figure.mass} kg</span> block is
        attached to a spring with stiffness{" "}
        <span className={styles.highlight}>{figure.stiffness} N/m</span>. Find
        its angular frequency.
      </div>
      <SpringFigure {...figure} />
      <button
        type="button"
        className={styles.newVariantBtn}
        onClick={() => setVariantIdx((i) => (i + 1) % QUESTION_VARIANTS.length)}
      >
        <i className="bi bi-arrow-clockwise" aria-hidden="true" />
        New variant
      </button>
    </>
  );
}

function QuizScores() {
  return (
    <>
      <div className={styles.outcomeTitle}>Average score per question</div>
      <div
        className={styles.bars}
        role="img"
        aria-label={QUIZ_SCORES.map(
          (score, i) => `Question ${i + 1}: ${score}%`,
        ).join(", ")}
      >
        {QUIZ_SCORES.map((score, i) => (
          <div
            key={i}
            className={classNames(
              styles.barCol,
              score === LOWEST_SCORE && styles.barLow,
            )}
          >
            <span>{score}%</span>
            <div
              className={styles.bar}
              style={{ height: `${score * 0.8}px` }}
            />
            <span>{i + 1}</span>
          </div>
        ))}
      </div>
      <div className={classNames(styles.note, "text-center")}>Question</div>
    </>
  );
}

function StudentIssues() {
  return (
    <div className={styles.rows}>
      {ISSUES.map(({ title, detail, fixReady }) => (
        <div key={title} className={styles.row}>
          <div>
            <div>{title}</div>
            <div className={styles.note}>{detail}</div>
          </div>
          {fixReady && (
            <span className={classNames(styles.highlight, "text-nowrap")}>
              Fix ready
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function NewSemester() {
  return (
    <table className={styles.dates}>
      <thead>
        <tr>
          <th>Due date</th>
          <th>Fall 2026</th>
          <th>Spring 2027</th>
        </tr>
      </thead>
      <tbody>
        {DUE_DATES.map(({ name, fall, spring, note }) => (
          <tr key={name}>
            <td>
              <span className="text-nowrap">{name}</span>
              {note && <div className={styles.note}>{note}</div>}
            </td>
            <td>{fall}</td>
            <td className={styles.highlight}>{spring}</td>
          </tr>
        ))}
        <tr>
          <td colSpan={3} className={styles.note}>
            + 37 more assessments
          </td>
        </tr>
      </tbody>
    </table>
  );
}

const TASKS = [
  {
    title: "Turn a PDF into a randomized exam",
    description: "Every student gets a randomized variant.",
    attachment: "Midterm 1 photocopy.pdf",
    prompt: "Make this midterm photocopy PDF a randomized assessment.",
    reply: "Your assessment is ready to review.",
    Result: RandomizedQuestion,
  },
  {
    title: "Ask how the last assessment went",
    description: "See what went wrong, then fix it.",
    prompt: "How did Quiz 2 go?",
    reply: "Most of it went well, but students struggled with Question 4.",
    Result: QuizScores,
    followUp:
      "One variant was much harder. It needs integration by parts, while the others only need substitution. Want me to even them out?",
  },
  {
    title: "Automatically handle student issues",
    description: "Find the real problems and prepare fixes.",
    prompt: "Take care of the Homework 3 issues.",
    reply: "I checked all 12 reports. Two questions need a fix.",
    Result: StudentIssues,
    followUp: "Want me to apply the two fixes?",
  },
  {
    title: "Set up next semester",
    description: "New course instance, new dates.",
    prompt: "Set up Spring 2027 from Fall 2026.",
    reply: "Here\u2019s your new Spring 2027 course instance.",
    Result: NewSemester,
  },
];

/**
 * Shows one chat at a time. The task list sits beside the chat on wide screens
 * and becomes a grid of buttons above it on phones.
 */
export function ScoutCapabilitiesShowcase() {
  const [selected, setSelected] = useState(0);

  return (
    <div className={styles.showcase}>
      <div className={styles.taskList}>
        {TASKS.map(({ title, description }, i) => (
          <button
            key={title}
            type="button"
            className={styles.task}
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            <span className={styles.taskTitle}>{title}</span>
            <span className={styles.taskDescription}>{description}</span>
          </button>
        ))}
      </div>
      <div className={styles.chats}>
        {TASKS.map(
          ({ title, attachment, prompt, reply, Result, followUp }, i) => (
            <section
              key={title}
              aria-label={title}
              className={classNames(
                styles.chatSection,
                i !== selected && styles.unselected,
              )}
            >
              <div className={styles.chat}>
                <div className={styles.bubble}>
                  {attachment && (
                    <div className={styles.attachment}>
                      <i className="bi bi-paperclip" aria-hidden="true" />{" "}
                      {attachment}
                    </div>
                  )}
                  {prompt}
                </div>
                <div className={styles.reply}>
                  <ScoutIcon size={30} />
                  <div className={styles.replyBody}>
                    <div>{reply}</div>
                    <div className={styles.outcome}>
                      <Result />
                    </div>
                    {followUp && <div>{followUp}</div>}
                  </div>
                </div>
              </div>
            </section>
          ),
        )}
      </div>
    </div>
  );
}
