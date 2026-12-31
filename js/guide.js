/* How to perform each exercise, beginner mistakes, and starting-weight estimates.
   start: [ratio of body weight, kind]
     kind "bar"   = total barbell weight (bar is 20 kg)
     kind "db"    = weight of EACH dumbbell
     kind "db1"   = one dumbbell held with both hands
     kind "cable" = cable stack setting (stacks differ between machines)
     kind "bw"    = bodyweight only
   Estimates are cautious starting points for a beginner; adjust after your first session. */

const DEFAULT_BW = 67;

const GUIDE = {
  /* ---------- PUSH ---------- */
  benchPress: {
    start: [0.45, "bar"],
    steps: [
      "Lie on the bench with eyes under the bar, feet flat on the floor.",
      "Grip a little wider than shoulders. Squeeze shoulder blades together and down.",
      "Unrack and hold the bar over your shoulders with straight arms.",
      "Breathe in and lower the bar slowly (2–3 s) to your mid-chest, elbows about 45° from your body.",
      "Touch your chest lightly, then press up and slightly back to the start. Breathe out at the top.",
    ],
    mistakes: [
      ["Bouncing the bar off the chest", "Pause for a split second on the chest and control the way down."],
      ["Elbows flared out to 90°", "Tuck elbows to about 45° – easier on the shoulders."],
      ["Hips lifting off the bench", "Keep glutes on the bench; push with your feet, not your hips."],
      ["Lifting without a spotter or safeties", "Use safety pins or ask someone to spot you, especially near failure."],
    ],
  },
  seatedDbPress: {
    start: [0.12, "db"],
    steps: [
      "Set the bench upright. Sit with your back against the pad, feet planted.",
      "Kick the dumbbells up to shoulder height, palms facing forward.",
      "Brace your abs and press the dumbbells up until arms are almost straight.",
      "Lower slowly until the dumbbells are at ear/shoulder level.",
    ],
    mistakes: [
      ["Arching the lower back off the pad", "Keep your back and head against the bench; use lighter weights."],
      ["Lowering only halfway", "Bring the dumbbells down to about ear height each rep."],
      ["Banging the dumbbells together at the top", "Stop just short of touching to keep tension on the shoulders."],
    ],
  },
  inclineDbPress: {
    start: [0.15, "db"],
    steps: [
      "Set the bench to a low incline (about 30°, 2–3 notches).",
      "Sit with dumbbells on your thighs, then lie back and bring them to your upper chest.",
      "Press up over your upper chest, bringing the dumbbells slightly together.",
      "Lower slowly until you feel a stretch across your chest.",
    ],
    mistakes: [
      ["Bench too steep", "Above ~45° it becomes a shoulder press. Keep it low."],
      ["Dropping the weights fast", "Lower for 2–3 seconds every rep."],
      ["Wrists bent back", "Keep knuckles pointing up, wrists stacked over elbows."],
    ],
  },
  latRaise: {
    start: [0.06, "db"],
    steps: [
      "Stand tall holding light dumbbells at your sides, slight bend in the elbows.",
      "Lean forward very slightly and brace your abs.",
      "Raise your arms out to the sides, leading with the elbows, until level with your shoulders.",
      "Pause for a second, then lower slowly (2–3 s).",
    ],
    mistakes: [
      ["Using weights that are too heavy and swinging", "Go light (3–5 kg). The shoulder is a small muscle."],
      ["Shrugging up to the ears", "Keep shoulders down; think 'arms long and wide'."],
      ["Raising above shoulder height", "Stop at shoulder level – higher just works the traps."],
    ],
  },
  pushdown: {
    start: [0.22, "cable"],
    steps: [
      "Attach a rope or straight bar to the high pulley.",
      "Stand close, slight forward lean, elbows tucked against your sides.",
      "Push the handle down until your arms are fully straight. Squeeze the back of the arms.",
      "Let your forearms come up slowly to about chest height; elbows stay still.",
    ],
    mistakes: [
      ["Elbows moving forward and back", "Pin elbows to your ribs – only the forearms move."],
      ["Leaning your body weight over the handle", "Stand tall; if you must lean, the weight is too heavy."],
      ["Short, fast reps", "Straighten the arms fully and control the way up."],
    ],
  },
  dbBench: {
    start: [0.18, "db"],
    steps: [
      "Sit on the bench with dumbbells on your knees.",
      "Lie back and use your knees to kick the dumbbells up to chest level.",
      "Press up over your chest until arms are straight.",
      "Lower slowly to the sides of your chest, elbows about 45°.",
      "When finished, bring the dumbbells to your chest and sit up – don't drop them out wide.",
    ],
    mistakes: [
      ["Dumbbells drifting over the face", "Press over the middle of the chest."],
      ["Partial reps", "Lower until you feel a chest stretch, upper arms just below the bench line."],
      ["Dropping the dumbbells to the side at the end", "Bring them to your chest and sit up safely."],
    ],
  },
  ohp: {
    start: [0.30, "bar"],
    steps: [
      "Set the bar at upper-chest height in the rack. Grip just outside shoulder width.",
      "Unrack with the bar resting on your front shoulders, elbows slightly in front of the bar.",
      "Squeeze glutes and abs hard. Move your chin back.",
      "Press straight up past your face, then push your head forward 'through the window' at the top.",
      "Lower under control back to your shoulders.",
    ],
    mistakes: [
      ["Leaning back and arching the lower back", "Squeeze glutes, brace abs; lower the weight if needed."],
      ["Pressing the bar forward around the face", "Move your head back so the bar travels in a straight line."],
      ["Using legs to bounce the bar up", "Keep knees locked – this is a strict press."],
    ],
  },
  cableFly: {
    start: [0.075, "cable"],
    steps: [
      "Set both pulleys at the lowest point. Hold a handle in each hand.",
      "Step forward into a staggered stance, arms down and slightly out to the sides, soft elbows.",
      "Sweep your hands up and together in an arc until they meet in front of your upper chest/chin.",
      "Squeeze your upper chest for a second, then lower slowly back to the start.",
    ],
    mistakes: [
      ["Bending the elbows and pressing", "Keep the same small elbow bend the whole time."],
      ["Shrugging the shoulders up", "Keep shoulders down; lift with the chest."],
      ["Going too heavy", "This is a squeeze exercise – light and controlled."],
    ],
  },

  cableLatRaise: {
    start: [0.04, "cable"],
    steps: [
      "Set the pulley at the lowest point. Stand side-on, handle in the hand farthest from the machine.",
      "Hold the machine with your other hand for balance.",
      "Raise your arm out to the side up to shoulder height, slight bend in the elbow.",
      "Lower slowly. Finish all reps, then switch sides.",
    ],
    mistakes: [
      ["Leaning away to swing the weight", "Stand tall; use the lightest plate if needed."],
      ["Shrugging", "Keep the shoulder down and away from your ear."],
      ["Rushing the lowering part", "Take 2–3 seconds on the way down."],
    ],
  },
  ohTriceps: {
    start: [0.15, "db1"],
    steps: [
      "Sit on an upright bench. Hold one dumbbell with both hands under the top plate.",
      "Press it straight overhead.",
      "Keeping elbows pointing up and close to your head, lower the dumbbell behind your head.",
      "Straighten your arms back to the top and squeeze the back of the arms.",
    ],
    mistakes: [
      ["Elbows flaring out wide", "Keep elbows pointing forward/up, close to your head."],
      ["Arching the lower back", "Sit with back against the pad, ribs down."],
      ["Going too heavy too soon", "Start light – the stretched position is demanding on the elbows."],
    ],
  },

  /* ---------- PULL ---------- */
  bbRow: {
    start: [0.45, "bar"],
    steps: [
      "Stand with feet hip-width, bar over mid-foot. Grip just outside your knees.",
      "Soften knees and hinge at the hips until your chest is about 45°, back flat.",
      "Pull the bar to your belly button, driving elbows back and squeezing shoulder blades.",
      "Lower slowly until your arms are straight. Keep your back angle the same.",
    ],
    mistakes: [
      ["Rounding the back", "Chest up, back flat – use a lighter bar if your back rounds."],
      ["Standing up more each rep to jerk the weight", "Keep your torso still; only the arms move."],
      ["Pulling to the chest", "Pull to the belly button to use the lats."],
    ],
  },
  latPulldown: {
    start: [0.45, "cable"],
    steps: [
      "Attach a long bar to the high pulley. Sit (or kneel) with thighs secured.",
      "Grip a bit wider than shoulders, arms straight.",
      "Lean back slightly, chest up, and pull the bar to your upper chest.",
      "Squeeze your back, then let the bar rise slowly until your arms are straight.",
    ],
    mistakes: [
      ["Pulling behind the neck", "Always pull to the front, to the upper chest."],
      ["Leaning back a lot and swinging", "Small lean only; use a weight you can control."],
      ["Using arms only", "Think 'elbows down to your back pockets'."],
    ],
  },
  dbRow: {
    start: [0.20, "db"],
    steps: [
      "Put one knee and the same-side hand on the bench. Other foot on the floor.",
      "Hold the dumbbell with a straight arm, back flat and level.",
      "Pull the dumbbell up towards your hip, elbow close to your body.",
      "Pause at the top, then lower until your arm is straight. Do all reps, then switch.",
    ],
    mistakes: [
      ["Twisting the body to lift the weight", "Keep shoulders and hips square to the floor."],
      ["Pulling to the chest with elbow flared", "Pull towards the hip, elbow tucked."],
      ["Short range", "Let the arm fully straighten at the bottom for a good stretch."],
    ],
  },
  facePull: {
    start: [0.15, "cable"],
    steps: [
      "Set a rope on the pulley at face height. Hold the ends with thumbs pointing back.",
      "Step back until arms are straight, stand tall.",
      "Pull the rope towards your eyes, splitting the ends apart, elbows high and wide.",
      "Squeeze shoulder blades for a second, then return slowly.",
    ],
    mistakes: [
      ["Elbows dropping low (turns into a row)", "Keep elbows at shoulder height or higher."],
      ["Too heavy, leaning back", "Light weight, strict form – this is for shoulder health."],
      ["Pulling to the chest", "Aim for the forehead/eyes."],
    ],
  },
  dbCurl: {
    start: [0.10, "db"],
    steps: [
      "Stand tall with dumbbells at your sides, palms facing forward.",
      "Keep elbows by your sides and curl the weights up towards your shoulders.",
      "Squeeze your biceps at the top for a second.",
      "Lower slowly (2–3 s) until arms are straight.",
    ],
    mistakes: [
      ["Swinging the body to lift", "Stand against a wall or sit if you swing; use lighter weights."],
      ["Elbows moving forward", "Elbows stay by your ribs the whole time."],
      ["Not straightening the arms at the bottom", "Full range = more growth."],
    ],
  },
  deadlift: {
    start: [0.60, "bar"],
    steps: [
      "Stand with mid-foot under the bar, feet hip-width.",
      "Hinge down and grip the bar just outside your legs. Bring shins to the bar.",
      "Chest up, back flat, pull the slack out of the bar ('pull your shoulders down').",
      "Push the floor away with your legs; keep the bar touching your legs as you stand tall.",
      "Lower by pushing hips back first, then bend knees once the bar passes them.",
    ],
    mistakes: [
      ["Rounded lower back", "Brace hard, chest up. If it rounds, the weight is too heavy."],
      ["Bar drifting away from the legs", "Keep it dragging up your shins and thighs."],
      ["Leaning back at the top", "Just stand tall – squeeze glutes, no backward lean."],
      ["Jerking the bar off the floor", "Pull the slack out first, then push smoothly."],
    ],
  },
  seatedRow: {
    start: [0.45, "cable"],
    steps: [
      "Sit at the low pulley with feet on the platform, knees slightly bent.",
      "Hold the handle with arms straight, sit tall with chest up.",
      "Pull the handle to your stomach, squeezing shoulder blades together.",
      "Let the arms extend slowly forward without rounding your back.",
    ],
    mistakes: [
      ["Rocking back and forth", "Keep your torso nearly still – a small lean only."],
      ["Shrugging shoulders up", "Shoulders down, pull with the elbows."],
      ["Rounding the back on the return", "Stay tall; let only the arms go forward."],
    ],
  },
  straightArm: {
    start: [0.18, "cable"],
    steps: [
      "Attach a bar or rope to the high pulley. Step back and lean forward slightly.",
      "Hold the bar with arms nearly straight at about head height.",
      "Sweep the bar down in an arc to your thighs, keeping arms straight.",
      "Squeeze your lats, then let the bar rise slowly back up.",
    ],
    mistakes: [
      ["Bending the elbows (turns into a pushdown)", "Keep arms long with just a soft bend."],
      ["Using body weight to push down", "Keep the torso still; reduce the weight."],
      ["Not feeling the back", "Think 'pull with the armpits'."],
    ],
  },
  rearFly: {
    start: [0.045, "db"],
    steps: [
      "Hinge forward at the hips (or lie chest-down on an incline bench).",
      "Hold light dumbbells under your chest, palms facing each other, soft elbows.",
      "Open your arms out to the sides until they are level with your body.",
      "Pause, then lower slowly.",
    ],
    mistakes: [
      ["Too heavy, swinging", "Go very light – 2–4 kg is plenty to start."],
      ["Squeezing shoulder blades hard (turns into a row)", "Think 'arms wide', not 'pinch the back'."],
      ["Standing up during the set", "Keep the hinge – use the incline bench for support."],
    ],
  },
  hammerCurl: {
    start: [0.12, "db"],
    steps: [
      "Stand tall, dumbbells at your sides with palms facing your body.",
      "Keep palms facing in and curl the dumbbells up to your shoulders.",
      "Squeeze, then lower slowly to straight arms.",
    ],
    mistakes: [
      ["Swinging the body", "Stand still; lighter weight."],
      ["Elbows drifting forward", "Keep elbows by your ribs."],
      ["Rushing the reps", "1 s up, 2–3 s down."],
    ],
  },

  /* ---------- ARMS & SHOULDERS ---------- */
  arnoldPress: {
    start: [0.10, "db"],
    steps: [
      "Sit on an upright bench, back against the pad.",
      "Hold the dumbbells in front of your shoulders, palms facing you, elbows in front.",
      "Press up while turning your palms to face forward, until arms are almost straight.",
      "Reverse the turn on the way down, ending palms facing you at chin level.",
    ],
    mistakes: [
      ["Rushing the twist", "Turn the palms smoothly through the whole press."],
      ["Arching the lower back", "Back flat against the pad, abs braced."],
      ["Going too heavy", "Start lighter than your normal shoulder press."],
    ],
  },
  closeGripBench: {
    start: [0.35, "bar"],
    steps: [
      "Lie on the bench like a normal bench press.",
      "Grip the bar about shoulder-width (hands just inside where your chest starts).",
      "Lower slowly to your lower chest with elbows close to your sides.",
      "Press up by straightening your arms, squeezing the back of the arms at the top.",
    ],
    mistakes: [
      ["Hands too close together", "Shoulder-width is enough – very narrow hurts the wrists."],
      ["Elbows flaring out", "Keep elbows tucked so the triceps do the work."],
      ["No spotter or safeties", "Use safety pins or a spotter, like any bench press."],
    ],
  },
  bbCurl: {
    start: [0.30, "bar"],
    steps: [
      "Stand tall, hold the bar with palms up, hands shoulder-width.",
      "Pin your elbows to your sides.",
      "Curl the bar up to your upper chest, squeezing the biceps.",
      "Lower slowly (2–3 s) until arms are straight.",
    ],
    mistakes: [
      ["Swinging the hips to lift the bar", "Stand still; lighter bar (an EZ bar or empty bar is fine)."],
      ["Elbows moving forward", "Elbows stay by your ribs."],
      ["Dropping the bar fast", "Control the way down – that's half the work."],
    ],
  },
  cableOhExt: {
    start: [0.15, "cable"],
    steps: [
      "Attach a rope to the pulley at about chest height. Turn away from the machine.",
      "Hold the rope behind your head with elbows pointing forward, staggered stance, slight lean.",
      "Straighten your arms forward and up, spreading the rope ends at the end.",
      "Let your hands come back slowly behind your head; keep elbows still.",
    ],
    mistakes: [
      ["Elbows moving up and down", "Keep elbows fixed – only the forearms move."],
      ["Too heavy, body rocking", "Light weight and a steady stance."],
      ["Short range", "Get a full stretch behind the head each rep."],
    ],
  },

  dbShrug: {
    start: [0.24, "db"],
    steps: [
      "Stand tall with heavy-ish dumbbells at your sides, palms facing in.",
      "Keep arms straight and lift your shoulders straight up towards your ears.",
      "Hold the top for 1–2 seconds and squeeze.",
      "Lower slowly until you feel a stretch in your upper traps.",
    ],
    mistakes: [
      ["Rolling the shoulders in circles", "Just straight up and straight down."],
      ["Bending the arms to lift", "Arms stay straight like ropes – the traps do the work."],
      ["Tiny bouncy reps", "Full height, pause at the top, slow down."],
    ],
  },

  /* ---------- LEGS ---------- */
  backSquat: {
    start: [0.45, "bar"],
    steps: [
      "Set the bar at upper-chest height and the safety bars just below your bottom position.",
      "Step under, bar on the upper back (not on the neck). Grip just outside shoulders.",
      "Stand up, take 2–3 steps back, feet shoulder-width, toes slightly out.",
      "Breathe in, brace your abs, then sit down and back. Knees move out over your toes.",
      "Go as low as you can with a flat back (thighs parallel or lower), then drive up.",
    ],
    mistakes: [
      ["Knees caving inward", "Push knees out over your toes."],
      ["Heels lifting", "Weight on mid-foot and heels; widen your stance a little."],
      ["Squatting too shallow", "Aim for thighs parallel to the floor – use a lighter bar if needed."],
      ["Rounding the back at the bottom", "Brace hard, chest up; only go as deep as you can stay flat."],
    ],
  },
  dbRdl: {
    start: [0.18, "db"],
    steps: [
      "Stand tall, dumbbells in front of your thighs, knees soft.",
      "Push your hips back (like closing a car door with your bum).",
      "Let the dumbbells slide down your thighs, back flat, until you feel a strong hamstring stretch.",
      "Squeeze your glutes and push hips forward to stand tall.",
    ],
    mistakes: [
      ["Squatting down instead of hinging", "Knees stay slightly bent and still – hips go back."],
      ["Rounding the back to reach lower", "Stop when the stretch is strong, usually around the knees or mid-shin."],
      ["Dumbbells swinging away from the legs", "Keep them close to your legs the whole time."],
    ],
  },
  lunge: {
    start: [0.09, "db"],
    steps: [
      "Stand tall with dumbbells at your sides.",
      "Take a long step backwards with one leg.",
      "Lower until both knees are about 90°, back knee just above the floor.",
      "Push through the front heel to step back up. Alternate legs or finish one side first.",
    ],
    mistakes: [
      ["Front knee caving inward", "Keep the knee in line with your middle toes."],
      ["Step too short", "Take a big enough step so the front shin stays fairly upright."],
      ["Leaning forward a lot", "Chest up, shoulders over hips."],
    ],
  },
  calfRaise: {
    start: [0.15, "db"],
    steps: [
      "Stand with the balls of your feet on a weight plate or step, heels hanging off.",
      "Hold dumbbells at your sides (or one, and hold something for balance).",
      "Rise up as high as you can onto your toes. Pause 1 s.",
      "Lower slowly until you feel a deep calf stretch.",
    ],
    mistakes: [
      ["Bouncing quickly", "Pause at the top and bottom of every rep."],
      ["Half reps", "Full stretch at the bottom, full squeeze at the top."],
      ["Bending the knees to help", "Keep legs straight."],
    ],
  },
  plank: {
    start: [0, "bw"],
    steps: [
      "Place elbows under your shoulders, forearms on the floor.",
      "Step feet back so your body forms a straight line from head to heels.",
      "Squeeze glutes and brace your abs. Breathe normally.",
      "Hold for the time, then rest.",
    ],
    mistakes: [
      ["Hips sagging", "Squeeze glutes and tuck the pelvis slightly."],
      ["Hips too high", "Body should be a straight line like a plank of wood."],
      ["Holding your breath", "Breathe slowly through the nose."],
    ],
  },
  hipThrust: {
    start: [0.60, "bar"],
    steps: [
      "Sit on the floor with your upper back against the side of the bench.",
      "Roll the bar over your hips (use a pad or folded towel).",
      "Feet flat, about hip-width, knees bent.",
      "Drive your hips up until your body is flat from shoulders to knees. Squeeze glutes hard for 1 s.",
      "Lower your hips slowly and repeat.",
    ],
    mistakes: [
      ["Arching the lower back at the top", "Tuck your chin and ribs down; stop when hips are level."],
      ["Feet too far forward or back", "At the top your shins should be vertical."],
      ["Pushing through the toes", "Drive through your heels."],
    ],
  },
  crunch: {
    start: [0, "bw"],
    steps: [
      "Lie on your back, knees bent, feet flat.",
      "Fingertips lightly by your ears (or arms crossed on chest).",
      "Breathe out and curl your ribs towards your hips, lifting shoulder blades off the floor.",
      "Pause, then lower slowly.",
    ],
    mistakes: [
      ["Pulling on the neck", "Hands just touch the head – look at the ceiling."],
      ["Sitting all the way up", "Small curl; lower back stays on the floor."],
      ["Going too fast", "Slow and controlled; squeeze the abs."],
    ],
  },
};

/* Common dumbbell sizes and rounding for estimates. */
function estimateKg(exId, bodyKg) {
  const g = GUIDE[exId];
  if (!g) return null;
  const [ratio, kind] = g.start;
  if (kind === "bw" || !ratio) return null;
  const raw = ratio * (bodyKg || DEFAULT_BW);
  if (kind === "bar") return Math.max(20, Math.round(raw / 2.5) * 2.5);
  if (kind === "cable") return Math.max(2.5, Math.round(raw / 2.5) * 2.5);
  // dumbbells: 1 kg steps up to 10 kg, then 2 kg steps
  if (raw < 10) return Math.max(2, Math.round(raw));
  return Math.round(raw / 2) * 2;
}

function estimateText(exId, kg) {
  const g = GUIDE[exId];
  const kind = g.start[1];
  if (kind === "bw") return "Bodyweight (add dumbbells later)";
  if (kind === "bar") {
    const side = (kg - 20) / 2;
    return side > 0 ? `${kg} kg total (20 kg bar + ${side} kg each side)` : `${kg} kg (empty 20 kg bar)`;
  }
  if (kind === "db") return `${kg} kg each dumbbell`;
  if (kind === "db1") return `${kg} kg (one dumbbell)`;
  return `${kg} kg on the stack (machines differ, adjust)`;
}
