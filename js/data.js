/* Gym app data: exercises, weekly plan, cardio, food.
   Profile: build muscle, beginner, no injuries, no food restrictions. */

const MUSCLE_NAMES = {
  chest: "Chest",
  shoulders: "Front/side shoulders",
  rearDelts: "Rear shoulders",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  abs: "Abs",
  obliques: "Obliques",
  traps: "Traps",
  upperBack: "Upper back",
  lats: "Lats",
  lowerBack: "Lower back",
  glutes: "Glutes",
  quads: "Quads",
  hamstrings: "Hamstrings",
  calves: "Calves",
};

/* Each exercise:
   sets, reps (text), rest (seconds), main/helper muscles, anim key, load type,
   tips (short form cues), alt (easier alternative). */
const EXERCISES = {
  /* ---------- PUSH ---------- */
  benchPress: {
    name: "Barbell bench press",
    sets: 3, reps: "8–10", rest: 120,
    main: ["chest"], helper: ["shoulders", "triceps"],
    anim: "press", load: "bar",
    tips: [
      "Feet flat, squeeze shoulder blades together and down.",
      "Lower the bar to mid-chest, elbows about 45° from your body.",
      "Press up and slightly back. Use a spotter or safety pins.",
    ],
    alt: "Dumbbell bench press or push-ups (knees down if needed).",
  },
  seatedDbPress: {
    name: "Seated dumbbell shoulder press",
    sets: 3, reps: "8–12", rest: 90,
    main: ["shoulders"], helper: ["triceps", "traps"],
    anim: "ohpSeated", load: "db",
    tips: [
      "Bench upright, back flat against the pad.",
      "Start with dumbbells at ear height, palms forward.",
      "Press up without clashing the dumbbells; don't arch your lower back.",
    ],
    alt: "Lighter dumbbells, one arm at a time, or a cable shoulder press.",
  },
  inclineDbPress: {
    name: "Incline dumbbell press",
    sets: 3, reps: "10–12", rest: 90,
    main: ["chest"], helper: ["shoulders", "triceps"],
    anim: "press", load: "db",
    tips: [
      "Set the bench to a low incline (about 30°).",
      "Lower the dumbbells to the sides of your upper chest.",
      "Press up and slightly together; control the way down (2–3 s).",
    ],
    alt: "Flat dumbbell press or incline push-ups on the bench.",
  },
  latRaise: {
    name: "Dumbbell lateral raise",
    sets: 3, reps: "12–15", rest: 60,
    main: ["shoulders"], helper: ["traps"],
    anim: "raise", load: "db",
    tips: [
      "Light weight. Slight bend in the elbows.",
      "Raise out to the sides until arms are level with your shoulders.",
      "Lead with the elbows; don't swing or shrug.",
    ],
    alt: "Seated lateral raise or one arm at a time holding the bench.",
  },
  pushdown: {
    name: "Cable triceps pushdown",
    sets: 3, reps: "10–12", rest: 60,
    main: ["triceps"], helper: ["forearms"],
    anim: "pushdown", load: null,
    tips: [
      "High pulley with a rope or bar. Elbows pinned to your sides.",
      "Push down until arms are straight, squeeze for a second.",
      "Only your forearms move; don't lean over the weight.",
    ],
    alt: "Bench dips with bent knees, or a lighter weight with one arm.",
  },
  dbBench: {
    name: "Dumbbell bench press",
    sets: 3, reps: "8–12", rest: 90,
    main: ["chest"], helper: ["shoulders", "triceps"],
    anim: "press", load: "db",
    tips: [
      "Kick the dumbbells up from your knees as you lie back.",
      "Lower slowly until you feel a stretch in your chest.",
      "Press up; keep wrists straight over elbows.",
    ],
    alt: "Push-ups (on knees or hands on the bench).",
  },
  ohp: {
    name: "Standing barbell overhead press",
    sets: 3, reps: "8–10", rest: 120,
    main: ["shoulders"], helper: ["triceps", "traps", "abs"],
    anim: "ohp", load: "bar",
    tips: [
      "Bar on your front shoulders, hands just outside shoulder width.",
      "Squeeze glutes and abs so your back doesn't arch.",
      "Move your head back slightly, press straight up, then push your head through.",
    ],
    alt: "Seated dumbbell shoulder press.",
  },
  cableFly: {
    name: "Cable chest fly",
    sets: 3, reps: "12–15", rest: 60,
    main: ["chest"], helper: ["shoulders"],
    anim: "fly", load: null,
    tips: [
      "Handles at chest height, staggered stance, slight forward lean.",
      "Keep a soft bend in the elbows like hugging a tree.",
      "Bring hands together in front of your chest, squeeze, return slowly.",
    ],
    alt: "Dumbbell fly on a flat bench (light), or single-arm cable fly.",
  },
  cableLatRaise: {
    name: "Cable lateral raise",
    sets: 3, reps: "12–15", rest: 60,
    main: ["shoulders"], helper: ["traps"],
    anim: "raise", load: null,
    tips: [
      "Low pulley, stand side-on, handle in the far hand.",
      "Raise out to shoulder height with a slight elbow bend.",
      "Lower slowly; do both sides.",
    ],
    alt: "Dumbbell lateral raise with light weights.",
  },
  ohTriceps: {
    name: "Overhead dumbbell triceps extension",
    sets: 3, reps: "10–12", rest: 60,
    main: ["triceps"], helper: ["shoulders"],
    anim: "ohExt", load: "db",
    tips: [
      "Hold one dumbbell with both hands, arms overhead (seated is easier).",
      "Lower behind your head, keeping elbows pointing up.",
      "Straighten your arms fully; keep your ribs down.",
    ],
    alt: "Cable rope pushdown or bench dips with bent knees.",
  },

  /* ---------- PULL ---------- */
  bbRow: {
    name: "Barbell bent-over row",
    sets: 3, reps: "8–10", rest: 120,
    main: ["lats", "upperBack"], helper: ["rearDelts", "biceps", "lowerBack"],
    anim: "row", load: "bar",
    tips: [
      "Hinge at the hips with your back flat, knees soft, chest about 45°.",
      "Pull the bar to your belly button, elbows back.",
      "Lower under control; don't jerk your body up.",
    ],
    alt: "Chest-supported dumbbell row (lie face-down on an incline bench).",
  },
  latPulldown: {
    name: "Cable lat pulldown",
    sets: 3, reps: "10–12", rest: 90,
    main: ["lats"], helper: ["biceps", "upperBack", "rearDelts"],
    anim: "pulldown", load: null,
    tips: [
      "High pulley. Sit or kneel, grip a bit wider than shoulders.",
      "Chest up, pull the bar to your upper chest.",
      "Think 'elbows down to your pockets'. Control it back up.",
    ],
    alt: "Single-arm cable pulldown (kneeling), lighter weight.",
  },
  dbRow: {
    name: "One-arm dumbbell row",
    sets: 3, reps: "10 each arm", rest: 90,
    main: ["lats", "upperBack"], helper: ["biceps", "rearDelts"],
    anim: "row", load: "db",
    tips: [
      "One hand and knee on the bench, back flat.",
      "Pull the dumbbell towards your hip, not your chest.",
      "Pause at the top, lower until your arm is straight.",
    ],
    alt: "Two-arm chest-supported dumbbell row on an incline bench.",
  },
  facePull: {
    name: "Cable face pull",
    sets: 3, reps: "12–15", rest: 60,
    main: ["rearDelts", "upperBack"], helper: ["traps"],
    anim: "facepull", load: null,
    tips: [
      "Rope at face height, thumbs pointing back.",
      "Pull towards your eyes, elbows high and wide.",
      "Squeeze your shoulder blades; return slowly.",
    ],
    alt: "Bent-over dumbbell rear-delt fly (very light).",
  },
  dbCurl: {
    name: "Dumbbell biceps curl",
    sets: 3, reps: "10–12", rest: 60,
    main: ["biceps"], helper: ["forearms"],
    anim: "curl", load: "db",
    tips: [
      "Stand tall, elbows by your sides.",
      "Curl up while turning palms up; squeeze at the top.",
      "Lower slowly (2–3 s). No swinging.",
    ],
    alt: "Seated curls or cable curls with a lighter weight.",
  },
  deadlift: {
    name: "Barbell deadlift",
    sets: 3, reps: "5–6", rest: 150,
    main: ["glutes", "hamstrings", "lowerBack"], helper: ["lats", "traps", "quads", "forearms"],
    anim: "deadlift", load: "bar",
    tips: [
      "Bar over mid-foot, shins close. Hips higher than knees.",
      "Flat back, brace your abs, push the floor away.",
      "Keep the bar close to your legs. Stand tall, don't lean back.",
    ],
    alt: "Dumbbell Romanian deadlift or kettlebell/dumbbell sumo deadlift.",
  },
  seatedRow: {
    name: "Seated cable row",
    sets: 3, reps: "10–12", rest: 90,
    main: ["upperBack", "lats"], helper: ["biceps", "rearDelts"],
    anim: "seatedRow", load: null,
    tips: [
      "Sit tall, knees slightly bent, chest up.",
      "Pull the handle to your stomach, shoulder blades together.",
      "Let your arms stretch forward without rounding your back.",
    ],
    alt: "One-arm dumbbell row.",
  },
  straightArm: {
    name: "Straight-arm cable pulldown",
    sets: 3, reps: "12–15", rest: 60,
    main: ["lats"], helper: ["triceps", "abs"],
    anim: "straightArm", load: null,
    tips: [
      "High pulley, bar or rope. Slight forward lean, soft knees.",
      "Keep arms nearly straight and sweep the bar down to your thighs.",
      "Feel your armpits/lats working, not your triceps.",
    ],
    alt: "Lat pulldown with a lighter weight.",
  },
  rearFly: {
    name: "Dumbbell rear-delt fly",
    sets: 3, reps: "12–15", rest: 60,
    main: ["rearDelts"], helper: ["upperBack", "traps"],
    anim: "raise", load: "db",
    tips: [
      "Hinge forward or lie face-down on an incline bench.",
      "Very light dumbbells, slight bend in elbows.",
      "Open your arms out wide, pause, lower slowly.",
    ],
    alt: "Cable face pull with a light weight.",
  },
  hammerCurl: {
    name: "Hammer curl",
    sets: 3, reps: "10–12", rest: 60,
    main: ["biceps", "forearms"], helper: [],
    anim: "curl", load: "db",
    tips: [
      "Palms face each other the whole time.",
      "Elbows stay by your sides.",
      "Squeeze at the top, lower slowly.",
    ],
    alt: "Cable rope curl.",
  },

  /* ---------- LEGS ---------- */
  backSquat: {
    name: "Barbell back squat",
    sets: 3, reps: "8–10", rest: 150,
    main: ["quads", "glutes"], helper: ["hamstrings", "lowerBack", "abs"],
    anim: "squat", load: "bar",
    tips: [
      "Bar on your upper back (not your neck), feet shoulder-width.",
      "Brace your abs, sit down and back, knees follow your toes.",
      "Go as low as you can with a flat back. Use safety bars.",
    ],
    alt: "Goblet squat with a dumbbell, or squat to a bench.",
  },
  dbRdl: {
    name: "Dumbbell Romanian deadlift",
    sets: 3, reps: "10", rest: 120,
    main: ["hamstrings", "glutes"], helper: ["lowerBack", "forearms"],
    anim: "hinge", load: "db",
    tips: [
      "Soft knees, push your hips back like closing a car door.",
      "Dumbbells slide down your thighs; back stays flat.",
      "Stop when you feel a strong hamstring stretch, then squeeze glutes to stand.",
    ],
    alt: "Glute bridge on the floor, or a shorter range RDL.",
  },
  lunge: {
    name: "Dumbbell reverse lunge",
    sets: 3, reps: "10 each leg", rest: 90,
    main: ["quads", "glutes"], helper: ["hamstrings", "calves"],
    anim: "lunge", load: "db",
    tips: [
      "Step back and lower until both knees are about 90°.",
      "Keep your chest up and front heel down.",
      "Push through the front foot to stand. Hold the bench for balance if needed.",
    ],
    alt: "Bodyweight reverse lunge or step-ups on a low box.",
  },
  calfRaise: {
    name: "Standing dumbbell calf raise",
    sets: 3, reps: "12–15", rest: 60,
    main: ["calves"], helper: [],
    anim: "calf", load: "db",
    tips: [
      "Balls of your feet on a plate or step, heels hanging off.",
      "Rise as high as possible, pause 1 s at the top.",
      "Lower slowly into a full stretch.",
    ],
    alt: "Bodyweight calf raises on flat ground.",
  },
  plank: {
    name: "Plank",
    sets: 3, reps: "30–45 s", rest: 60,
    main: ["abs"], helper: ["obliques", "shoulders", "glutes"],
    anim: "plank", load: null,
    tips: [
      "Elbows under shoulders, body in a straight line.",
      "Squeeze glutes and brace like you're about to be punched.",
      "Breathe normally. Stop when your hips start to sag.",
    ],
    alt: "Plank on your knees, or shorter 15–20 s holds.",
  },
  gobletSquat: {
    name: "Goblet squat",
    sets: 3, reps: "10–12", rest: 90,
    main: ["quads", "glutes"], helper: ["abs", "hamstrings"],
    anim: "gobletSquat", load: "db",
    tips: [
      "Hold one dumbbell vertically against your chest.",
      "Sit between your heels, elbows inside your knees.",
      "Keep your chest tall and heels down; drive up.",
    ],
    alt: "Bodyweight squat to a bench.",
  },
  hipThrust: {
    name: "Barbell hip thrust",
    sets: 3, reps: "10–12", rest: 90,
    main: ["glutes"], helper: ["hamstrings", "quads"],
    anim: "hipThrust", load: "bar",
    tips: [
      "Upper back on the bench edge, bar over your hips (use a pad or towel).",
      "Feet flat, shins vertical at the top.",
      "Drive hips up, squeeze glutes hard, chin tucked. Don't arch your back.",
    ],
    alt: "Glute bridge on the floor (bodyweight or a dumbbell).",
  },
  splitSquat: {
    name: "Bulgarian split squat",
    sets: 3, reps: "8–10 each leg", rest: 90,
    main: ["quads", "glutes"], helper: ["hamstrings", "calves"],
    anim: "lunge", load: "db",
    tips: [
      "Back foot on the bench, front foot far enough forward.",
      "Lower straight down until your back knee nearly touches the floor.",
      "Start with bodyweight; hold the bench or a rack for balance.",
    ],
    alt: "Split squat with both feet on the floor.",
  },
  singleCalf: {
    name: "Single-leg calf raise",
    sets: 3, reps: "12–15 each", rest: 60,
    main: ["calves"], helper: [],
    anim: "calf", load: "db",
    tips: [
      "Hold something for balance, dumbbell in the other hand.",
      "Full stretch at the bottom, high at the top.",
      "Slow and controlled, no bouncing.",
    ],
    alt: "Two-leg calf raise.",
  },
  crunch: {
    name: "Crunch",
    sets: 3, reps: "12–15", rest: 60,
    main: ["abs"], helper: ["obliques"],
    anim: "crunch", load: null,
    tips: [
      "Lie on your back, knees bent, hands by your ears (don't pull your neck).",
      "Curl your ribs towards your hips; lower back stays down.",
      "Breathe out as you come up.",
    ],
    alt: "Dead bug or knee plank.",
  },
};

/* Cardio session templates. segments: [label, minutes, kind] kind: easy|steady|hard */
const CARDIO = {
  moderateWalk: {
    title: "Incline walk",
    type: "Moderate",
    kit: "Treadmill",
    desc: "Incline 6–8%, about 5–5.5 km/h. You can talk in short sentences (effort 5–6/10).",
    segments: [["Warm-up walk", 3, "easy"], ["Incline walk", 17, "steady"], ["Cool-down", 2, "easy"]],
  },
  moderateBike: {
    title: "Steady bike",
    type: "Moderate",
    kit: "Bike",
    desc: "Steady pace, 80–90 rpm, light-medium resistance. Breathing harder but in control (5–6/10).",
    segments: [["Warm-up spin", 3, "easy"], ["Steady ride", 17, "steady"], ["Cool-down", 2, "easy"]],
  },
  bikeIntervals: {
    title: "Bike intervals 30/60",
    type: "Intervals",
    kit: "Bike",
    desc: "8 rounds: 30 s hard (8/10, high resistance) then 60 s easy spin.",
    segments: [["Warm-up spin", 4, "easy"],
      ...Array.from({ length: 8 }, (_, i) => [
        [`Round ${i + 1}: HARD`, 0.5, "hard"], [`Round ${i + 1}: easy`, 1, "easy"]]).flat(),
      ["Cool-down", 3, "easy"]],
  },
  treadIntervals: {
    title: "Treadmill hill intervals",
    type: "Intervals",
    kit: "Treadmill",
    desc: "6 rounds: 1 min brisk incline walk or light jog (7–8/10), 90 s easy walk.",
    segments: [["Warm-up walk", 4, "easy"],
      ...Array.from({ length: 6 }, (_, i) => [
        [`Round ${i + 1}: HARD`, 1, "hard"], [`Round ${i + 1}: easy`, 1.5, "easy"]]).flat(),
      ["Cool-down", 3, "easy"]],
  },
  easyWalk: {
    title: "Easy cool-down walk",
    type: "Easy",
    kit: "Treadmill or bike",
    desc: "Flat, easy pace after legs. Just flush the legs out (3–4/10).",
    segments: [["Easy walk", 15, "easy"]],
  },
  restWalk: {
    title: "Optional relaxed walk",
    type: "Rest day",
    kit: "Outside or treadmill",
    desc: "Only if you feel like it. Gentle walk and stretching.",
    segments: [["Relaxed walk", 20, "easy"]],
  },
};

/* Week plan. Index 0 = Monday ... 6 = Sunday. */
const WEEK = [
  { day: "Mon", name: "Push A", focus: "Chest · Shoulders · Triceps",
    ex: ["benchPress", "seatedDbPress", "inclineDbPress", "latRaise", "pushdown"], cardio: "moderateWalk" },
  { day: "Tue", name: "Pull A", focus: "Back · Rear shoulders · Biceps",
    ex: ["bbRow", "latPulldown", "dbRow", "facePull", "dbCurl"], cardio: "bikeIntervals" },
  { day: "Wed", name: "Legs A", focus: "Quads · Hamstrings · Glutes · Core",
    ex: ["backSquat", "dbRdl", "lunge", "calfRaise", "plank"], cardio: "easyWalk" },
  { day: "Thu", name: "Push B", focus: "Chest · Shoulders · Triceps",
    ex: ["dbBench", "ohp", "cableFly", "cableLatRaise", "ohTriceps"], cardio: "moderateBike" },
  { day: "Fri", name: "Pull B", focus: "Back · Rear shoulders · Biceps",
    ex: ["deadlift", "seatedRow", "straightArm", "rearFly", "hammerCurl"], cardio: "treadIntervals" },
  { day: "Sat", name: "Legs B", focus: "Glutes · Quads · Core",
    ex: ["gobletSquat", "hipThrust", "splitSquat", "singleCalf", "crunch"], cardio: "easyWalk" },
  { day: "Sun", name: "Rest", focus: "Recover, eat well, sleep",
    ex: [], cardio: "restWalk" },
];

/* ---------- FOOD (Kano-friendly) ---------- */
const MEALS = [
  { // Mon
    breakfast: "3-egg omelette with tomato, onion & pepper + 2 slices of bread + a cup of koko (pap)",
    lunch: "Rice and beans (shinkafa da wake) with fish stew + sliced cucumber and tomato",
    snack: "Banana + a handful of groundnuts (or kuli-kuli)",
    pre: "2 wraps of moi moi + 1 banana (60–90 min before gym)",
    post: "Tuwo shinkafa with miyan kuka and a big piece of beef",
    bed: "Glass of fura da nono or warm milk",
  },
  { // Tue
    breakfast: "Kosai (akara) with koko + 2 boiled eggs",
    lunch: "Jollof rice with grilled chicken + coleslaw or zogale salad",
    snack: "Kunu aya (tiger nut) + 2–3 dates (dabino)",
    pre: "Bread with 2 boiled eggs + an orange",
    post: "Tuwo masara with miyan kubewa (okra) and fish",
    bed: "2 boiled eggs or a small bowl of beans",
  },
  { // Wed
    breakfast: "Yam with egg sauce (tomato, onion, 3 eggs)",
    lunch: "Beans porridge with plantain or bread + fried/peppered fish",
    snack: "Watermelon + groundnuts",
    pre: "Masa (waina) 3–4 pieces with a little miyan taushe + kunu",
    post: "White rice with chicken stew + vegetables (cabbage, carrot)",
    bed: "Fura da nono",
  },
  { // Thu
    breakfast: "Moi moi + koko + 1 banana",
    lunch: "Tuwo shinkafa with miyan taushe (pumpkin & spinach) and beef",
    snack: "Kunu gyada (groundnut kunu) + an orange",
    pre: "Rice (small plate) with 2 boiled eggs",
    post: "Chicken pepper soup with boiled yam or rice + vegetables",
    bed: "Glass of milk or yoghurt + 2–3 dates",
  },
  { // Fri
    breakfast: "Dan wake with oil, pepper & a boiled egg on top + zogale",
    lunch: "Fried rice with chicken + moi moi",
    snack: "Mango or pawpaw + groundnuts",
    pre: "Bread + 2 eggs (fried in little oil) + banana",
    post: "Catfish pepper soup + rice, or tuwo with miyan kuka and fish",
    bed: "Kunu + 2 boiled eggs",
  },
  { // Sat
    breakfast: "Gwate (vegetable porridge) with fish + 2 boiled eggs",
    lunch: "Rice and stew with beef suya-style strips + salad",
    snack: "Kunu aya + guava",
    pre: "Moi moi + bread + kunu (small cup)",
    post: "Jollof rice with chicken and moi moi",
    bed: "Fura da nono",
  },
  { // Sun (rest day: a bit less rice/tuwo, still high protein)
    breakfast: "Kosai with koko + 2 eggs",
    lunch: "Beans and plantain with fish stew",
    snack: "Fruit salad (pawpaw, banana, watermelon) + groundnuts",
    pre: "Rest day: no pre-workout meal needed",
    post: "Light dinner: chicken or fish pepper soup + vegetables, small portion of rice",
    bed: "Milk or yoghurt",
  },
];

const PRE_OPTIONS = [
  "Moi moi (2 wraps) + banana",
  "Bread + 2 boiled eggs + an orange",
  "Small plate of rice + boiled eggs",
  "Masa (3–4) + kunu",
  "Kunu aya + 3 dates + 2 boiled eggs",
  "Koko + kosai (small portion, not too oily)",
];

const POST_OPTIONS = [
  "Tuwo shinkafa/masara + miyan kuka or kubewa + beef or fish",
  "Rice and chicken stew + vegetables",
  "Jollof rice + chicken + moi moi",
  "Rice and beans + fish stew",
  "Pepper soup (chicken/fish/catfish) + yam or rice",
  "Yam + egg sauce (3–4 eggs)",
];

const FOOD_TIPS = [
  "Eat a proper meal 2–3 hours before the gym, or a light one 60–90 minutes before (carbs + a little protein, not too oily).",
  "Have your post-workout dinner within 1–2 hours after cardio. Make it your biggest protein meal.",
  "Put protein in every meal: eggs, beans, moi moi, kosai, fish, chicken or beef.",
  "To build muscle you need to eat a little more than you burn. If your weight is not going up after 2 weeks, add a snack (kunu + groundnuts) or a bigger portion of rice/tuwo.",
  "Aim to gain about 0.25–0.5 kg per week. Weigh yourself in the morning, 2–3 times a week.",
  "Drink water all day, plus 500 ml during training. Kano heat means you lose more sweat.",
  "Fill half your plate with vegetables (zogale, alayyahu, cabbage, tomato, carrot) at lunch and dinner.",
];
