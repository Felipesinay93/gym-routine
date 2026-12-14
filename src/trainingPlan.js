/**
 * Weekly training plan.
 *
 * This is the only place the routine lives. To change the week, edit the
 * objects below. The page lists them in array order, which should stay
 * Monday through Sunday.
 *
 * Fields:
 * - weekday: JavaScript day index (0 Sunday, 1 Monday, … 6 Saturday).
 *   Used only to match "today". The list order is what the page renders.
 * - name: day label shown on the card.
 * - kind: "strength", "cardio", or "rest". Rest days are drawn quieter.
 * - title: session name (Push day, Cardio, Rest, …).
 * - focus: muscle groups or cardio options. Leave "" for rest.
 * - note: short extra, such as "+ 10 min abs". Leave "" when there is none.
 *
 * To move a session, swap two objects (and their weekday values). To add
 * exercises later, add an `exercises` array — the page ignores unknown fields.
 */

export const trainingPlan = [
  {
    weekday: 1,
    name: "Monday",
    kind: "strength",
    title: "Push day",
    focus: "Chest and triceps",
    note: "+ 10 min abs",
  },
  {
    weekday: 2,
    name: "Tuesday",
    kind: "cardio",
    title: "Cardio",
    focus: "Boxing, cycling, or jogging",
    note: "Any one of them",
  },
  {
    weekday: 3,
    name: "Wednesday",
    kind: "strength",
    title: "Pull day",
    focus: "Back and biceps",
    note: "+ 10 min abs",
  },
  {
    weekday: 4,
    name: "Thursday",
    kind: "cardio",
    title: "Cardio",
    focus: "Boxing, cycling, or jogging",
    note: "Any one of them",
  },
  {
    weekday: 5,
    name: "Friday",
    kind: "strength",
    title: "Legs day",
    focus: "Mainly legs, plus some shoulders",
    note: "+ 10 min abs",
  },
  {
    weekday: 6,
    name: "Saturday",
    kind: "rest",
    title: "Rest",
    focus: "",
    note: "",
  },
  {
    weekday: 0,
    name: "Sunday",
    kind: "rest",
    title: "Rest",
    focus: "",
    note: "",
  },
];
