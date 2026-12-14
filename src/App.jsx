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

export function App() {
  const today = startOfLocalDay(new Date());
  const monday = mondayOfWeek(today);
  const trainingDays = trainingPlan.filter((day) => day.kind !== "rest").length;
  const restDays = trainingPlan.length - trainingDays;

  return (
    <main className="page">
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
        {trainingPlan.map((day, index) => {
          const date = addDays(monday, index);
          const isToday = sameDay(date, today);

          return (
            <li
              key={day.name}
              className={
                isToday
                  ? "day day--today"
                  : day.kind === "rest"
                    ? "day day--rest"
                    : "day"
              }
              aria-current={isToday ? "date" : undefined}
            >
              <div className="day-top">
                <span className="day-name">
                  <span className="day-name-full">{day.name}</span>
                  <span className="day-name-short">{day.name.slice(0, 3)}</span>
                </span>
                <time dateTime={isoDate(date)}>
                  {monthName.format(date)} {date.getDate()}
                </time>
              </div>
              {isToday ? (
                <p className="today-pill">Today</p>
              ) : (
                <p className="today-pill today-pill--empty" aria-hidden="true">
                  Today
                </p>
              )}
              <h2 className="title">{day.title}</h2>
              {day.focus ? <p className="focus">{day.focus}</p> : null}
              {day.note ? <p className="note">{day.note}</p> : null}
            </li>
          );
        })}
      </ol>
    </main>
  );
}
