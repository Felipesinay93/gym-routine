# Gym week

Felipe's weekly gym plan. A static page: Monday through Sunday, five training days and two rest days, with today highlighted. Tap a training or cardio day to open the session. No account, no server, and no database.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually [http://localhost:5173](http://localhost:5173). The highlighted day follows the clock on the phone or computer you open it on.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`. `npm run preview` serves that folder so you can check the production build.

## Deploy to Vercel

The project is a Vite app. Vercel detects that and needs no extra config.

1. The project lives at [github.com/Felipesinay93/gym-routine](https://github.com/Felipesinay93/gym-routine). In Vercel, choose **Add New… → Project** and import that repository.
2. Leave the defaults:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
3. Deploy. There are no environment variables.

From a machine with the [Vercel CLI](https://vercel.com/docs/cli) installed, the same defaults work from this folder:

```bash
npx vercel
```

Confirm the Vite preset, build command `npm run build`, and output directory `dist` if the CLI asks.

## Edit the plan

The whole routine is in [`src/trainingPlan.js`](src/trainingPlan.js).

- Gym days use `blocks`. Each block is a muscle group (or the 10-minute abs finisher) with exercises. An exercise has a `name` and `sets`, such as `4 × 6–8`.
- `absBlock` is shared by Monday, Wednesday, and Friday. Replace it on one day with a copy if that day should differ.
- Cardio days use `options`: a `name` and a short `detail` for how long and how hard. Tuesday and Thursday share `cardioOptions`.
- Rest days have no list.

To move a session, swap the two day objects, including each object's `weekday` (`0` is Sunday, `1` is Monday, through `6` for Saturday). The page lists days in array order, so keep that order Monday through Sunday.
