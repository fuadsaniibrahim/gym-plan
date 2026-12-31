/* Gym app data: exercises, weekly plan, cardio, food.
   Profile: build muscle, beginner, no injuries, no food restrictions. */

const MUSCLE_NAMES = {
  chest: "Chest",
  frontDelts: "Front delts",
  sideDelts: "Side delts",
  rearDelts: "Rear delts",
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
    main: ["chest"], helper: ["frontDelts", "triceps"],
    anim: "press", load: "bar",
    alt: "Dumbbell bench press or push-ups (knees down if needed).",
  },
  seatedDbPress: {
    name: "Seated dumbbell shoulder press",
    sets: 3, reps: "8–12", rest: 90,
    main: ["frontDelts"], helper: ["sideDelts", "triceps", "traps"],
    anim: "ohpSeated", load: "db",
    alt: "Lighter dumbbells, one arm at a time, or a cable shoulder press.",
  },
  inclineDbPress: {
    name: "Incline dumbbell press",
    sets: 3, reps: "10–12", rest: 90,
    main: ["chest"], helper: ["frontDelts", "triceps"],
    anim: "press", load: "db",
    alt: "Flat dumbbell press or incline push-ups on the bench.",
  },
  latRaise: {
    name: "Dumbbell lateral raise",
    sets: 3, reps: "12–15", rest: 60,
    main: ["sideDelts"], helper: ["traps"],
    anim: "raise", load: "db",
    alt: "Seated lateral raise or one arm at a time holding the bench.",
  },
  pushdown: {
    name: "Cable triceps pushdown",
    sets: 3, reps: "10–12", rest: 60,
    main: ["triceps"], helper: ["forearms"],
    anim: "pushdown", load: null,
    alt: "Bench dips with bent knees, or a lighter weight with one arm.",
  },
  dbBench: {
    name: "Dumbbell bench press",
    sets: 3, reps: "8–12", rest: 90,
    main: ["chest"], helper: ["frontDelts", "triceps"],
    anim: "press", load: "db",
    alt: "Push-ups (on knees or hands on the bench).",
  },
  ohp: {
    name: "Standing barbell overhead press",
    sets: 3, reps: "8–10", rest: 120,
    main: ["frontDelts"], helper: ["sideDelts", "triceps", "traps", "abs"],
    anim: "ohp", load: "bar",
    alt: "Seated dumbbell shoulder press.",
  },
  cableFly: {
    name: "Low-to-high cable fly",
    sets: 3, reps: "12–15", rest: 60,
    main: ["chest"], helper: ["frontDelts"],
    anim: "fly", load: null,
    alt: "Light dumbbell fly on a low incline bench, or one arm at a time.",
  },
  cableLatRaise: {
    name: "Cable lateral raise",
    sets: 3, reps: "12–15", rest: 60,
    main: ["sideDelts"], helper: ["traps"],
    anim: "raise", load: null,
    alt: "Dumbbell lateral raise with light weights.",
  },
  ohTriceps: {
    name: "Overhead dumbbell triceps extension",
    sets: 3, reps: "10–12", rest: 60,
    main: ["triceps"], helper: [],
    anim: "ohExt", load: "db",
    alt: "Cable rope pushdown or bench dips with bent knees.",
  },

  /* ---------- PULL ---------- */
  bbRow: {
    name: "Barbell bent-over row",
    sets: 3, reps: "8–10", rest: 120,
    main: ["lats", "upperBack"], helper: ["rearDelts", "biceps", "lowerBack"],
    anim: "row", load: "bar",
    alt: "Chest-supported dumbbell row (lie face-down on an incline bench).",
  },
  latPulldown: {
    name: "Cable lat pulldown",
    sets: 3, reps: "10–12", rest: 90,
    main: ["lats"], helper: ["biceps", "upperBack", "rearDelts"],
    anim: "pulldown", load: null,
    alt: "Single-arm cable pulldown (kneeling), lighter weight.",
  },
  dbRow: {
    name: "One-arm dumbbell row",
    sets: 3, reps: "10 each arm", rest: 90,
    main: ["lats", "upperBack"], helper: ["biceps", "rearDelts"],
    anim: "row", load: "db",
    alt: "Two-arm chest-supported dumbbell row on an incline bench.",
  },
  facePull: {
    name: "Cable face pull",
    sets: 3, reps: "12–15", rest: 60,
    main: ["rearDelts", "upperBack"], helper: ["traps", "sideDelts"],
    anim: "facepull", load: null,
    alt: "Bent-over dumbbell rear-delt fly (very light).",
  },
  dbCurl: {
    name: "Dumbbell biceps curl",
    sets: 3, reps: "10–12", rest: 60,
    main: ["biceps"], helper: ["forearms"],
    anim: "curl", load: "db",
    alt: "Seated curls or cable curls with a lighter weight.",
  },
  deadlift: {
    name: "Barbell deadlift",
    sets: 3, reps: "5–6", rest: 150,
    main: ["glutes", "hamstrings", "lowerBack"], helper: ["lats", "traps", "quads", "forearms"],
    anim: "deadlift", load: "bar",
    alt: "Dumbbell Romanian deadlift or kettlebell/dumbbell sumo deadlift.",
  },
  seatedRow: {
    name: "Seated cable row",
    sets: 3, reps: "10–12", rest: 90,
    main: ["upperBack", "lats"], helper: ["biceps", "rearDelts"],
    anim: "seatedRow", load: null,
    alt: "One-arm dumbbell row.",
  },
  straightArm: {
    name: "Straight-arm cable pulldown",
    sets: 3, reps: "12–15", rest: 60,
    main: ["lats"], helper: ["triceps", "abs"],
    anim: "straightArm", load: null,
    alt: "Lat pulldown with a lighter weight.",
  },
  rearFly: {
    name: "Dumbbell rear-delt fly",
    sets: 3, reps: "12–15", rest: 60,
    main: ["rearDelts"], helper: ["upperBack", "traps"],
    anim: "raise", load: "db",
    alt: "Cable face pull with a light weight.",
  },
  hammerCurl: {
    name: "Hammer curl",
    sets: 3, reps: "10–12", rest: 60,
    main: ["biceps", "forearms"], helper: [],
    anim: "curl", load: "db",
    alt: "Cable rope curl.",
  },

  /* ---------- ARMS & SHOULDERS ---------- */
  arnoldPress: {
    name: "Seated Arnold press",
    sets: 3, reps: "10–12", rest: 90,
    main: ["frontDelts", "sideDelts"], helper: ["triceps", "traps"],
    anim: "ohpSeated", load: "db",
    alt: "Seated dumbbell shoulder press with lighter dumbbells.",
  },
  closeGripBench: {
    name: "Close-grip bench press",
    sets: 3, reps: "8–10", rest: 120,
    main: ["triceps"], helper: ["chest", "frontDelts"],
    anim: "press", load: "bar",
    alt: "Push-ups with hands close together, or cable triceps pushdown.",
  },
  bbCurl: {
    name: "Barbell curl",
    sets: 3, reps: "8–10", rest: 90,
    main: ["biceps"], helper: ["forearms"],
    anim: "curl", load: "bar",
    alt: "Dumbbell curls (lighter, one arm at a time).",
  },
  cableOhExt: {
    name: "Cable overhead triceps extension",
    sets: 3, reps: "10–12", rest: 60,
    main: ["triceps"], helper: [],
    anim: "ohExt", load: null,
    alt: "Cable triceps pushdown.",
  },

  dbShrug: {
    name: "Dumbbell shrug",
    sets: 3, reps: "12–15", rest: 60,
    main: ["traps"], helper: ["forearms"],
    anim: "shrug", load: "db",
    alt: "Lighter dumbbells, or hold the top for 2 s with less weight.",
  },

  /* ---------- LEGS ---------- */
  backSquat: {
    name: "Barbell back squat",
    sets: 3, reps: "8–10", rest: 150,
    main: ["quads", "glutes"], helper: ["hamstrings", "lowerBack", "abs"],
    anim: "squat", load: "bar",
    alt: "Goblet squat with a dumbbell, or squat to a bench.",
  },
  dbRdl: {
    name: "Dumbbell Romanian deadlift",
    sets: 3, reps: "10", rest: 120,
    main: ["hamstrings", "glutes"], helper: ["lowerBack", "forearms"],
    anim: "hinge", load: "db",
    alt: "Glute bridge on the floor, or a shorter range RDL.",
  },
  lunge: {
    name: "Dumbbell reverse lunge",
    sets: 3, reps: "10 each leg", rest: 90,
    main: ["quads", "glutes"], helper: ["hamstrings", "calves"],
    anim: "lunge", load: "db",
    alt: "Bodyweight reverse lunge or step-ups on a low box.",
  },
  calfRaise: {
    name: "Standing dumbbell calf raise",
    sets: 3, reps: "12–15", rest: 60,
    main: ["calves"], helper: [],
    anim: "calf", load: "db",
    alt: "Bodyweight calf raises on flat ground.",
  },
  plank: {
    name: "Plank",
    sets: 3, reps: "30–45 s", rest: 60,
    main: ["abs"], helper: ["obliques", "frontDelts", "glutes"],
    anim: "plank", load: null,
    alt: "Plank on your knees, or shorter 15–20 s holds.",
  },
  hipThrust: {
    name: "Barbell hip thrust",
    sets: 3, reps: "10–12", rest: 90,
    main: ["glutes"], helper: ["hamstrings", "quads"],
    anim: "hipThrust", load: "bar",
    alt: "Glute bridge on the floor (bodyweight or a dumbbell).",
  },
  crunch: {
    name: "Crunch",
    sets: 3, reps: "12–15", rest: 60,
    main: ["abs"], helper: ["obliques"],
    anim: "crunch", load: null,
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
  { day: "Mon", name: "Push A", focus: "Chest (mid + upper) · Front, side & rear delts · Triceps",
    ex: ["benchPress", "inclineDbPress", "seatedDbPress", "latRaise", "rearFly", "pushdown"], cardio: "moderateWalk" },
  { day: "Tue", name: "Pull A", focus: "Lats · Mid back · Traps · Biceps · Forearms",
    ex: ["latPulldown", "bbRow", "dbRow", "dbShrug", "dbCurl", "hammerCurl"], cardio: "bikeIntervals" },
  { day: "Wed", name: "Legs", focus: "Quads · Hamstrings · Glutes · Calves · Core",
    ex: ["backSquat", "dbRdl", "hipThrust", "lunge", "calfRaise", "plank"], cardio: "easyWalk" },
  { day: "Thu", name: "Push B", focus: "Chest (mid + upper) · Front, side & rear delts · Triceps",
    ex: ["dbBench", "cableFly", "ohp", "cableLatRaise", "facePull", "ohTriceps"], cardio: "moderateBike" },
  { day: "Fri", name: "Pull B", focus: "Lats · Mid & lower back · Traps · Biceps · Forearms",
    ex: ["deadlift", "seatedRow", "straightArm", "dbShrug", "bbCurl", "hammerCurl"], cardio: "treadIntervals" },
  { day: "Sat", name: "Arms", focus: "Front, side & rear delts · Biceps · Triceps · Abs",
    ex: ["arnoldPress", "latRaise", "rearFly", "closeGripBench", "dbCurl", "cableOhExt", "crunch"], cardio: "moderateWalk" },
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
