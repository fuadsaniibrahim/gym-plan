# Gym Plan

A mobile-friendly gym web app for training at night in a normal gym. It uses plain HTML, CSS and JavaScript, with no backend and no build step. Your progress is saved on your phone in `localStorage`.

**Profile it's built for:** build muscle, beginner, no injuries, no food restrictions.
**Equipment:** dumbbells, barbell, bench, one cable machine, treadmill or bike.

## Features

- **Weekly plan (Push, Pull, Legs, Push, Pull, Arms & Shoulders, Sunday rest).** Each exercise shows sets, reps and rest time, step-by-step **how to do it**, common **beginner mistakes with the fix**, and an easier alternative.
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

| Day | Workout | Night cardio |
|-----|---------|--------------|
| Mon | Push A: bench press, seated DB press, incline DB press, lateral raise, triceps pushdown | Incline walk, 22 min (moderate) |
| Tue | Pull A: barbell row, lat pulldown, one-arm DB row, face pull, DB curl | Bike intervals 30/60 (19 min) |
| Wed | Legs: back squat, DB Romanian deadlift, hip thrust, reverse lunge, calf raise, plank | Easy walk, 15 min |
| Thu | Push B: DB bench, overhead press, cable fly, cable lateral raise, overhead triceps extension | Steady bike, 22 min (moderate) |
| Fri | Pull B: deadlift, seated cable row, straight-arm pulldown, rear-delt fly, hammer curl | Treadmill hill intervals (22 min) |
| Sat | Arms & Shoulders: Arnold press, close-grip bench, barbell curl, lateral raise, cable overhead triceps extension, crunch | Incline walk, 22 min (moderate) |
| Sun | Rest + optional stretching | Optional relaxed walk |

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
