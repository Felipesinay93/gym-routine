import { useCallback, useEffect, useId, useRef, useState } from "react";
import { trainingPlan } from "./trainingPlan.js";

function startOfLocalDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function mondayOfWeek(date) {
  const monday = startOfLocalDay(date);
  const day = monday.getDay();
  const delta = day === 0 ? -6 : 1 - day;
  monday.setDate(monday.getDate() + delta);
  return monday;
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const monthName = new Intl.DateTimeFormat("en-US", { month: "short" });

function formatWeekRange(monday) {
  const sunday = addDays(monday, 6);
  const year = sunday.getFullYear();

  if (
    monday.getMonth() === sunday.getMonth() &&
    monday.getFullYear() === sunday.getFullYear()
  ) {
    return `${monthName.format(monday)} ${monday.getDate()} – ${sunday.getDate()}, ${year}`;
  }

  if (monday.getFullYear() === sunday.getFullYear()) {
    return `${monthName.format(monday)} ${monday.getDate()} – ${monthName.format(sunday)} ${sunday.getDate()}, ${year}`;
  }

  return `${monthName.format(monday)} ${monday.getDate()}, ${monday.getFullYear()} – ${monthName.format(sunday)} ${sunday.getDate()}, ${year}`;
}

function formatDayDate(date) {
  return `${monthName.format(date)} ${date.getDate()}`;
}

function DaySummary({ day, date, isToday }) {
  const opens = day.kind !== "rest";

  return (
    <>
      <span className="day-top">
        <span className="day-name">
          <span className="day-name-full">{day.name}</span>
          <span className="day-name-short">{day.name.slice(0, 3)}</span>
        </span>
        <time dateTime={isoDate(date)}>{formatDayDate(date)}</time>
      </span>
      {isToday ? (
        <span className="today-pill">Today</span>
      ) : (
        <span className="today-pill today-pill--empty" aria-hidden="true">
          Today
        </span>
      )}
      <span className="title">{day.title}</span>
      {day.focus ? <span className="focus">{day.focus}</span> : null}
      <span className="day-foot">
        {day.note ? <span className="note">{day.note}</span> : null}
        {opens ? <span className="open-cue">Open</span> : null}
      </span>
    </>
  );
}

function SessionSheet({ day, date, onClose, returnFocusTo }) {
  const titleId = useId();
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();

    function onKey(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      returnFocusTo.current?.focus();
    };
  }, [onClose, returnFocusTo]);

  return (
    <div className="sheet-root">
      <button
        type="button"
        className="sheet-backdrop"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="sheet-head">
          <div>
            <p className="sheet-kicker">
              {day.name}
              <span aria-hidden="true"> · </span>
              {formatDayDate(date)}
            </p>
            <h2 id={titleId} className="sheet-title">
              {day.title}
            </h2>
            {day.focus ? <p className="sheet-focus">{day.focus}</p> : null}
          </div>
          <button
            ref={closeRef}
            type="button"
            className="sheet-close"
            onClick={onClose}
          >
            Close
          </button>
        </header>
        <div className="sheet-body">
          {day.lead ? <p className="sheet-lead">{day.lead}</p> : null}
          {day.blocks?.map((block) => (
            <section key={block.name} className="block">
              <h3 className="block-name">{block.name}</h3>
              <ul className="exercise-list">
                {block.exercises.map((exercise) => (
                  <li key={exercise.name} className="exercise">
                    <span className="exercise-name">{exercise.name}</span>
                    <span className="exercise-sets">{exercise.sets}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {day.options ? (
            <ul className="option-list">
              {day.options.map((option) => (
                <li key={option.name} className="option">
                  <h3>{option.name}</h3>
                  <p>{option.detail}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function App() {
  const today = startOfLocalDay(new Date());
  const monday = mondayOfWeek(today);
  const trainingDays = trainingPlan.filter((day) => day.kind !== "rest").length;
  const restDays = trainingPlan.length - trainingDays;
  const [openName, setOpenName] = useState(null);
  const openerRef = useRef(null);
  const closeSession = useCallback(() => setOpenName(null), []);

  const days = trainingPlan.map((day, index) => ({
    day,
    date: addDays(monday, index),
  }));
  const open = days.find(({ day }) => day.name === openName) ?? null;

  return (
    <main className="page">
      <div className="week-wrap" inert={open ? true : undefined}>
        <header className="masthead">
          <p className="kicker">Felipe</p>
          <h1>This week</h1>
          <p className="range">{formatWeekRange(monday)}</p>
          <p className="summary">
            {trainingDays} training {trainingDays === 1 ? "day" : "days"}
            {" · "}
            {restDays} rest {restDays === 1 ? "day" : "days"}
          </p>
        </header>

        <ol className="week">
          {days.map(({ day, date }) => {
            const isToday = sameDay(date, today);
            const className = isToday
              ? "day day--today"
              : day.kind === "rest"
                ? "day day--rest"
                : "day";
            const summary = (
              <DaySummary day={day} date={date} isToday={isToday} />
            );

            return (
              <li
                key={day.name}
                className={className}
                aria-current={isToday ? "date" : undefined}
              >
                {day.kind === "rest" ? (
                  <div className="day-hit day-hit--static">{summary}</div>
                ) : (
                  <button
                    type="button"
                    className="day-hit"
                    aria-haspopup="dialog"
                    aria-expanded={openName === day.name}
                    onClick={(event) => {
                      openerRef.current = event.currentTarget;
                      setOpenName(day.name);
                    }}
                  >
                    {summary}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {open ? (
        <SessionSheet
          day={open.day}
          date={open.date}
          onClose={closeSession}
          returnFocusTo={openerRef}
        />
      ) : null}
    </main>
  );
}
