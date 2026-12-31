# Gym Plan

A mobile-friendly gym web app for training at night in a normal gym. It uses plain HTML, CSS and JavaScript, with no backend and no build step. Your progress is saved on your phone in `localStorage`.

**Profile it's built for:** build muscle, beginner, no injuries, no food restrictions.
**Equipment:** dumbbells, barbell, bench, one cable machine, treadmill or bike.

## Features

- **Weekly plan (Push, Pull, Legs, Push, Pull, Arms & Shoulders, Sunday rest), with every muscle group trained completely in each session.** Each exercise shows sets, reps and rest time, step-by-step **how to do it**, common **beginner mistakes with the fix**, and an easier alternative.
- **Starting weights.** Each exercise has a suggested beginner starting weight for a 67 kg body weight. It shows greyed out in the kg box, the same way the target reps do. Type your own to override it. If you log your body weight on the Progress tab, the estimates scale to match. After your first session, last time's weight replaces the estimate.
- **Muscle diagrams.** Tap an exercise to see a front and back body diagram (inline SVG). Main muscles pulse in red and helper muscles in a lighter colour. A large looping animation shows the movement: the moving limbs are highlighted, with barbell, dumbbell, bench and cable-machine shapes, pauses at the top and bottom, and on-screen cues like "Lower slowly" and "Press up". Tap it to pause.
- **Set tracking.** Enter kg and reps, then tick off each set. Last session's numbers appear as placeholders, so ticking an empty set reuses them. Ticking a set starts a rest timer that beeps and vibrates when rest is over.
- **Night cardio.** A session after each workout: moderate on most days, intervals on Tuesday and Friday, an easy walk after leg day. The timer has warm-up, interval and cool-down segments, beeps between them, and keeps the screen on.
- **Food.** Daily meal ideas using foods easy to get in Kano (beans, eggs, rice, tuwo, moi moi, kosai, fish, chicken, beef, kunu, fruit, zogale and other vegetables). Includes pre- and post-workout options for night training, plus protein and calorie targets worked out from your body weight.
- **Progress.** A weekly checklist, workout and cardio counts, a body-weight log, and best and last weight for each lift.
- **Backup.** Export or import your data as a JSON file.
- **Works offline.** After the first visit, a service worker caches the app, so it still works without gym Wi-Fi. You can also add it to your home screen.

Training after midnight still counts as the previous day until 4 am.

## Weekly plan

Every session trains each of its muscle groups completely. A shoulder session hits the front, side **and** rear delts. A back session hits lats, mid back and traps. Legs covers quads, hamstrings, glutes and calves.

| Day | Workout | Night cardio |
|-----|---------|--------------|
| Mon | **Push A** (chest mid + upper, front/side/rear delts, triceps): bench press, incline DB press, seated DB shoulder press, lateral raise, rear-delt fly, triceps pushdown | Incline walk, 22 min (moderate) |
| Tue | **Pull A** (lats, mid back, traps, biceps, forearms): lat pulldown, barbell row, one-arm DB row, DB shrug, DB curl, hammer curl | Bike intervals 30/60 (19 min) |
| Wed | **Legs** (quads, hamstrings, glutes, calves, core): back squat, DB Romanian deadlift, hip thrust, reverse lunge, calf raise, plank | Easy walk, 15 min |
| Thu | **Push B** (chest mid + upper, front/side/rear delts, triceps): DB bench press, low-to-high cable fly, overhead press, cable lateral raise, face pull, overhead triceps extension | Steady bike, 22 min (moderate) |
| Fri | **Pull B** (lats, mid + lower back, traps, biceps, forearms): deadlift, seated cable row, straight-arm pulldown, DB shrug, barbell curl, hammer curl | Treadmill hill intervals (22 min) |
| Sat | **Arms & Shoulders** (front/side/rear delts, biceps, triceps, abs): Arnold press, lateral raise, rear-delt fly, close-grip bench, DB curl, cable overhead triceps extension, crunch | Incline walk, 22 min (moderate) |
| Sun | Rest + optional stretching | Optional relaxed walk |

The body diagram shows the front, side and rear delts separately.

**Progression:** once you hit the top of the rep range on every set, add 2.5 kg to the barbell or move up to the next dumbbell.

## Files

```
index.html             App shell and tab bar
css/style.css          Styles (dark, mobile-first)
js/data.js             Exercises, weekly plan, cardio sessions, meals. Edit this to change the plan
js/guide.js            How-to steps, beginner mistakes, starting-weight estimates
js/body.js             Body diagram SVGs and movement animations
js/app.js              Rendering, tracking, rest and cardio timers, storage
sw.js                  Offline cache (bump VERSION after changing files)
manifest.webmanifest   Add-to-home-screen settings
icons/                 App icons
```

## Install on iPhone

1. Open the link in **Safari**.
2. Tap **Share** (the square with an up arrow), then **Add to Home Screen**, then **Add**.
3. Always open the app from the home-screen icon. Its saved data is separate from Safari tabs.

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

The app is hosted on GitHub Pages from the `main` branch root. Push changes to `main`, and when you change any file, bump `VERSION` in `sw.js` so phones pick up the new version.

## Notes

- Data lives only in the browser on your phone. Clearing browser data deletes it, so export a backup from the Progress tab now and then.
- This is general fitness information, not medical advice. Stop if anything hurts, and start light while you learn each movement.
