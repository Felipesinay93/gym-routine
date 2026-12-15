/**
 * Weekly training plan.
 *
 * This is the only place the routine lives. The page lists days in array
 * order, which should stay Monday through Sunday.
 *
 * Fields on every day:
 * - weekday: JavaScript day index (0 Sunday, 1 Monday, … 6 Saturday).
 *   Used only to match "today".
 * - name, title, focus, note: labels on the week card.
 * - kind: "strength", "cardio", or "rest".
 *
 * Strength days use `blocks`. Each block has a name and `exercises`, and
 * each exercise has a `name` and `sets` (for example "4 × 6–8").
 * `absBlock` is the finisher on every gym day. To change it for one day
 * only, replace `absBlock` on that day with a copy of the object.
 *
 * Cardio days use `lead` and `options` (a name plus a short `detail`).
 * Both cardio days share `cardioOptions`. Copy the array onto one day if
 * that day should differ.
 *
 * Rest days have no blocks and no options.
 *
 * To move a session, swap two day objects, including their `weekday` values.
 */

const absBlock = {
  name: "10 min abs",
  exercises: [
    { name: "Cable crunch", sets: "3 × 12–15" },
    { name: "Hanging knee raise", sets: "3 × 10–12" },
    { name: "Machine crunch", sets: "3 × 12–15" },
  ],
};

const cardioOptions = [
  {
    name: "Boxing",
    detail:
      "20–30 min. Three-minute rounds with about a minute of rest. During a round, talking should be difficult.",
  },
  {
    name: "Cycling",
    detail:
      "30–40 min at a moderate pace you can still talk at, plus four 1-minute harder pushes.",
  },
  {
    name: "Jogging",
    detail:
      "25–35 min, easy enough to say a short sentence. Optional: six 20-second faster strides, walking to recover.",
  },
];

export const trainingPlan = [
  {
    weekday: 1,
    name: "Monday",
    kind: "strength",
    title: "Push day",
    focus: "Chest and triceps",
    note: "+ 10 min abs",
    blocks: [
      {
        name: "Chest",
        exercises: [
          { name: "Barbell bench press", sets: "4 × 6–8" },
          { name: "Incline dumbbell press", sets: "3 × 8–10" },
          { name: "Cable fly", sets: "3 × 12–15" },
        ],
      },
      {
        name: "Triceps",
        exercises: [
          { name: "Rope pushdown", sets: "3 × 10–12" },
          { name: "EZ-bar skull crusher", sets: "3 × 8–10" },
          { name: "Machine dip", sets: "3 × 8–12" },
        ],
      },
      absBlock,
    ],
  },
  {
    weekday: 2,
    name: "Tuesday",
    kind: "cardio",
    title: "Cardio",
    focus: "Boxing, cycling, or jogging",
    note: "Any one of them",
    lead: "Pick any one.",
    options: cardioOptions,
  },
  {
    weekday: 3,
    name: "Wednesday",
    kind: "strength",
    title: "Pull day",
    focus: "Back and biceps",
    note: "+ 10 min abs",
    blocks: [
      {
        name: "Back",
        exercises: [
          { name: "Lat pulldown", sets: "4 × 8–10" },
          { name: "Barbell bent-over row", sets: "4 × 6–8" },
          { name: "Seated cable row", sets: "3 × 10–12" },
        ],
      },
      {
        name: "Biceps",
        exercises: [
          { name: "Barbell curl", sets: "3 × 8–10" },
          { name: "Incline dumbbell curl", sets: "3 × 10–12" },
          { name: "Cable hammer curl", sets: "3 × 12–15" },
        ],
      },
      absBlock,
    ],
  },
  {
    weekday: 4,
    name: "Thursday",
    kind: "cardio",
    title: "Cardio",
    focus: "Boxing, cycling, or jogging",
    note: "Any one of them",
    lead: "Pick any one.",
    options: cardioOptions,
  },
  {
    weekday: 5,
    name: "Friday",
    kind: "strength",
    title: "Legs day",
    focus: "Mainly legs, plus some shoulders",
    note: "+ 10 min abs",
    blocks: [
      {
        name: "Legs",
        exercises: [
          { name: "Barbell back squat", sets: "4 × 6–8" },
          { name: "Romanian deadlift", sets: "3 × 8–10" },
          { name: "Leg press", sets: "3 × 10–12" },
        ],
      },
      {
        name: "Shoulders",
        exercises: [
          { name: "Seated dumbbell press", sets: "3 × 8–10" },
          { name: "Dumbbell lateral raise", sets: "3 × 12–15" },
          { name: "Cable face pull", sets: "3 × 15–20" },
        ],
      },
      absBlock,
    ],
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
