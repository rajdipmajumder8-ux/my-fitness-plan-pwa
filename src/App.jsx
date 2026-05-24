import { useState } from "react";

const months = [
  {
    number: 1,
    title: "Foundation & Fat Loss Ignition",
    subtitle: "Reset your body, build the habit",
    color: "#FF6B35",
    target: "Lose 3–4 kg | Body Fat: 25% → 22%",
    calories: "2160 kcal",
    protein: "160g",
    carbs: "200g",
    fat: "65g",
    cardio: "3x/week · 30 min brisk walk (Wed, off days)",
    focus: "Learn the movements. Build consistency. Establish the split.",
    meals: [
      { time: "7:00 AM", meal: "4 whole eggs scrambled + 1 roti + black coffee (no sugar)" },
      { time: "10:00 AM", meal: "30g whey protein + 1 banana (pre-workout)" },
      { time: "1:00 PM", meal: "150g chicken breast + 1 cup rice + cucumber salad" },
      { time: "4:00 PM", meal: "100g paneer or Greek yogurt + 5 almonds" },
      { time: "7:30 PM", meal: "150g fish/chicken + 2 cups vegetables (no rice)" },
      { time: "10:00 PM", meal: "200ml warm milk or 20g cottage cheese" },
    ],
    training: [
      {
        day: "Monday",
        focus: "Chest + Triceps",
        tag: "PUSH",
        exercises: [
          "Flat Barbell Bench Press — 4×8 (main strength movement)",
          "Incline Dumbbell Press — 3×10",
          "Cable Chest Flyes — 3×12",
          "Tricep Pushdown (Rope) — 4×12",
          "Overhead Tricep Extension — 3×12",
          "Tricep Dips (Bodyweight) — 3×10",
        ]
      },
      {
        day: "Tuesday",
        focus: "Back + Biceps",
        tag: "PULL",
        exercises: [
          "Deadlift — 4×6 (go heavy, focus on form)",
          "Lat Pulldown (Wide Grip) — 4×10",
          "Seated Cable Row — 3×12",
          "Single Arm DB Row — 3×10 each",
          "Barbell Curl — 3×10",
          "Hammer Curl — 3×12",
        ]
      },
      {
        day: "Wednesday",
        focus: "Rest + Cardio",
        tag: "RECOVER",
        exercises: [
          "30 min brisk walk (moderate pace)",
          "Light stretching — 15 min",
          "Foam rolling — 10 min",
          "No weights today — let muscles recover",
        ]
      },
      {
        day: "Thursday",
        focus: "Shoulders + Traps",
        tag: "DELTS",
        exercises: [
          "Overhead Barbell Press — 4×8",
          "Dumbbell Lateral Raises — 4×15",
          "Rear Delt Dumbbell Flyes — 3×15",
          "Front Raises — 3×12",
          "Barbell Shrugs — 4×12",
          "Face Pulls (Cable) — 3×15",
        ]
      },
      {
        day: "Friday",
        focus: "Legs",
        tag: "LEGS",
        exercises: [
          "Back Squat — 4×8",
          "Leg Press — 3×12",
          "Romanian Deadlift — 3×10",
          "Leg Curl (Machine) — 3×12",
          "Leg Extension — 3×12",
          "Standing Calf Raises — 4×20",
        ]
      },
      {
        day: "Saturday",
        focus: "Arms (Biceps + Triceps)",
        tag: "ARMS",
        exercises: [
          "EZ Bar Bicep Curl — 4×10",
          "Incline Dumbbell Curl — 3×12",
          "Cable Bicep Curl — 3×15",
          "Close Grip Bench Press — 4×10",
          "Skull Crushers — 3×12",
          "Tricep Rope Pushdown — 3×15",
        ]
      },
      {
        day: "Sunday",
        focus: "Full Rest",
        tag: "REST",
        exercises: [
          "Complete rest — no gym",
          "Meal prep for the week",
          "Sleep 8+ hours",
          "Optional: 20 min gentle walk",
        ]
      },
    ],
    supplements: ["Whey Protein (post-workout)", "Creatine 5g daily", "Multivitamin (morning)"],
    tips: ["Weigh yourself every Monday morning (fasted)", "Take progress photos Week 1 & Week 4", "Drink 3–4L water daily", "No alcohol or sugary drinks"],
    milestone: "By end of Month 1: Face & neck noticeably leaner. Belly slightly smaller. Strength base fully established."
  },
  {
    number: 2,
    title: "Accelerated Fat Burn",
    subtitle: "Turn up the heat — fat is leaving",
    color: "#E63946",
    target: "Lose 3–4 kg | Body Fat: 22% → 18%",
    calories: "2100 kcal",
    protein: "165g",
    carbs: "190g",
    fat: "63g",
    cardio: "4x/week · 35 min (mix walk + cycling)",
    focus: "Add supersets. Increase intensity. Visible changes begin.",
    meals: [
      { time: "7:00 AM", meal: "5 egg whites + 1 whole egg omelette + black coffee" },
      { time: "10:00 AM", meal: "30g whey + 1 apple (pre-workout)" },
      { time: "1:00 PM", meal: "175g chicken/tuna + ¾ cup rice + broccoli" },
      { time: "4:00 PM", meal: "100g low fat paneer + cucumber" },
      { time: "7:30 PM", meal: "175g fish + large salad + 1 tsp olive oil" },
      { time: "10:00 PM", meal: "20g casein or 150ml milk" },
    ],
    training: [
      {
        day: "Monday",
        focus: "Chest + Triceps",
        tag: "PUSH",
        exercises: [
          "Flat Bench Press — 5×5 (HEAVY — beat last month)",
          "Incline DB Press — 4×10",
          "Pec Deck / Chest Fly Machine — 3×15",
          "SUPERSET: Cable Crossover + Push-up — 3×12+15",
          "Tricep Pushdown — 4×12",
          "SUPERSET: Overhead Extension + Dips — 3×12+10",
        ]
      },
      {
        day: "Tuesday",
        focus: "Back + Biceps",
        tag: "PULL",
        exercises: [
          "Weighted Pull-ups — 4×8 (add belt weight if possible)",
          "Bent Over Barbell Row — 4×8",
          "Seated Cable Row — 3×12",
          "Straight Arm Lat Pulldown — 3×15",
          "SUPERSET: Barbell Curl + Incline DB Curl — 3×10+12",
          "Hammer Curl — 3×12",
        ]
      },
      {
        day: "Wednesday",
        focus: "HIIT Cardio",
        tag: "CARDIO",
        exercises: [
          "Warm up: 5 min easy jog or cycle",
          "10 rounds: 40 seconds all-out / 20 seconds rest",
          "Exercises: burpees, jump squats, mountain climbers",
          "Cool down: 10 min walk",
          "Total session: ~30 min",
        ]
      },
      {
        day: "Thursday",
        focus: "Shoulders + Traps",
        tag: "DELTS",
        exercises: [
          "DB Overhead Press — 4×10",
          "Lateral Raises — 5×20 (high volume for width)",
          "Arnold Press — 3×12",
          "Upright Row — 3×12",
          "SUPERSET: Rear Delt Machine + Face Pulls — 4×15+15",
          "Barbell Shrugs — 4×15",
        ]
      },
      {
        day: "Friday",
        focus: "Legs",
        tag: "LEGS",
        exercises: [
          "Back Squat — 5×5 (go heavy)",
          "Bulgarian Split Squat — 3×10 each leg",
          "Leg Press — 4×12",
          "Romanian Deadlift — 3×10",
          "Leg Curl — 3×12",
          "Seated Calf Raise — 5×20",
        ]
      },
      {
        day: "Saturday",
        focus: "Arms (Biceps + Triceps)",
        tag: "ARMS",
        exercises: [
          "SUPERSET: Barbell Curl + Close Grip Bench — 4×10+10",
          "SUPERSET: Hammer Curl + Skull Crusher — 3×12+12",
          "Cable Bicep Curl — 3×15",
          "Tricep Rope Pushdown — 4×15",
          "Concentration Curl — 3×12 each",
          "Overhead DB Extension — 3×12",
        ]
      },
      {
        day: "Sunday",
        focus: "Active Recovery",
        tag: "REST",
        exercises: [
          "45 min easy walk",
          "Stretch & mobility — 20 min",
          "Meal prep for the week",
          "8 hours sleep",
        ]
      },
    ],
    supplements: ["Whey Protein", "Creatine 5g", "Fish Oil 2g", "Multivitamin"],
    tips: ["Add supersets to save time & burn more calories", "No cheat meals — you're in the crucial fat loss phase", "Track every single meal in MyFitnessPal", "Sleep before 11 PM every night"],
    milestone: "By end of Month 2: Waist 2–3 inches smaller. Chest and arms more defined. People will start noticing."
  },
  {
    number: 3,
    title: "The Reveal Phase",
    subtitle: "Muscle starts showing through the fat",
    color: "#2EC4B6",
    target: "Lose 2–3 kg | Body Fat: 18% → 15%",
    calories: "2050 kcal",
    protein: "170g",
    carbs: "180g",
    fat: "60g",
    cardio: "4x/week · 40 min (2 LISS + 2 HIIT)",
    focus: "Muscle separation begins. Upper abs visible. Arms getting veiny.",
    meals: [
      { time: "6:30 AM", meal: "Fasted cardio (optional) + black coffee" },
      { time: "8:00 AM", meal: "5 egg whites + oats 50g + berries" },
      { time: "11:00 AM", meal: "30g whey + 1 rice cake (pre-workout)" },
      { time: "2:00 PM", meal: "200g chicken + ½ cup rice + spinach salad" },
      { time: "5:00 PM", meal: "100g Greek yogurt + 10 almonds" },
      { time: "8:00 PM", meal: "200g fish + roasted vegetables (zero carb dinner)" },
      { time: "10:30 PM", meal: "Casein shake or 150g cottage cheese" },
    ],
    training: [
      {
        day: "Monday",
        focus: "Chest + Triceps",
        tag: "PUSH",
        exercises: [
          "Flat Bench Press — 5×6 (heavy strength work)",
          "Incline DB Press — 4×10",
          "Cable Flyes (Low to High) — 3×15",
          "SUPERSET: DB Pullover + Push-up Burnout — 3×12+MAX",
          "Tricep Pushdown — 4×15 (squeeze hard)",
          "SUPERSET: Skullcrusher + CG Bench — 3×10+10",
          "Tricep Dips — 3×12",
        ]
      },
      {
        day: "Tuesday",
        focus: "Back + Biceps",
        tag: "PULL",
        exercises: [
          "Pull-ups (Weighted) — 5×8",
          "T-Bar Row — 4×8",
          "Lat Pulldown (Close Grip) — 3×12",
          "Face Pulls — 4×20 (rear delt + upper back)",
          "SUPERSET: Preacher Curl + Concentration Curl — 4×10+12",
          "Cable Bicep Curl — 3×15",
        ]
      },
      {
        day: "Wednesday",
        focus: "HIIT + Abs",
        tag: "CARDIO",
        exercises: [
          "20 min HIIT cycling (high resistance intervals)",
          "Hanging Leg Raises — 4×15",
          "Cable Crunch — 3×20",
          "Oblique Twist — 3×20 each side",
          "Plank to failure — 3 sets",
        ]
      },
      {
        day: "Thursday",
        focus: "Shoulders + Traps",
        tag: "DELTS",
        exercises: [
          "Seated DB Shoulder Press — 4×10",
          "Lateral Raises DROP SET — 4×15→12→10 (no rest between drops)",
          "Cable Lateral Raise — 3×20 each arm",
          "Bent Over Rear Delt Raise — 4×20",
          "Barbell Shrugs — 4×15",
          "Face Pulls — 3×20",
        ]
      },
      {
        day: "Friday",
        focus: "Legs",
        tag: "LEGS",
        exercises: [
          "Squat — 4×8",
          "Hack Squat — 3×12",
          "Walking Lunges — 3×20 steps",
          "Leg Curl — 4×12",
          "Leg Extension — 3×15",
          "Donkey Calf Raise — 5×20",
        ]
      },
      {
        day: "Saturday",
        focus: "Arms (Biceps + Triceps)",
        tag: "ARMS",
        exercises: [
          "EZ Bar Curl — 4×10",
          "SUPERSET: Incline DB Curl + Overhead Extension — 4×12+12",
          "Spider Curl (Incline bench) — 3×15",
          "Cable Curl (Single arm) — 3×15 each",
          "Close Grip Bench Press — 4×10",
          "Rope Pushdown — 3×20",
        ]
      },
      {
        day: "Sunday",
        focus: "Full Rest",
        tag: "REST",
        exercises: [
          "Full rest — no training",
          "Meal prep Sunday",
          "Take Week 12 progress photos",
          "Sleep 8+ hours",
        ]
      },
    ],
    supplements: ["Whey Protein", "Creatine 5g", "Fish Oil 3g", "Multivitamin", "Vitamin D3 (5000 IU)"],
    tips: ["Introduce carb cycling: high carbs on training days, low on rest days", "Take Week 12 photos — you will be shocked", "Focus on mind-muscle connection every rep", "No late night eating — kitchen closes at 10:30 PM"],
    milestone: "By end of Month 3: Upper abs visible. Chest has clear shape. Arms look noticeably bigger. 8–10 kg total lost."
  },
  {
    number: 4,
    title: "Strength & Definition",
    subtitle: "Build muscle WHILE staying lean",
    color: "#7B2D8B",
    target: "Maintain OR lose 1–2 kg | BF: 15% → 13%",
    calories: "2300 kcal (slight reverse diet)",
    protein: "175g",
    carbs: "230g",
    fat: "70g",
    cardio: "3x/week · 30 min LISS only",
    focus: "Reverse diet begins. Chase strength PRs. Add muscle fullness.",
    meals: [
      { time: "7:00 AM", meal: "6 egg whites + 2 whole eggs + 2 slices whole grain bread" },
      { time: "10:30 AM", meal: "40g whey + 1 banana + 1 tbsp peanut butter" },
      { time: "1:30 PM", meal: "200g chicken + 1 cup rice + vegetables" },
      { time: "4:30 PM", meal: "150g paneer / Greek yogurt + fruit" },
      { time: "8:00 PM", meal: "200g chicken/fish + sweet potato 150g + salad" },
      { time: "10:30 PM", meal: "Casein shake 30g or milk + almonds" },
    ],
    training: [
      {
        day: "Monday",
        focus: "Chest + Triceps",
        tag: "PUSH",
        exercises: [
          "Flat Bench Press — 5×5 HEAVY (aim for new max)",
          "Incline Barbell Press — 4×8",
          "DB Flyes — 4×12",
          "Cable Crossover — 4×15",
          "Weighted Dips — 4×10",
          "SUPERSET: Skullcrusher + Close Grip — 4×10+8",
          "Rope Pushdown (burnout) — 3×20",
        ]
      },
      {
        day: "Tuesday",
        focus: "Back + Biceps",
        tag: "PULL",
        exercises: [
          "Conventional Deadlift — 5×5 (heaviest lift of week)",
          "Wide Grip Pull-up — 4×10",
          "Barbell Row — 4×8",
          "DB Pullover — 3×12",
          "SUPERSET: Barbell Curl + Hammer Curl — 4×10+12",
          "Incline DB Curl — 3×12",
        ]
      },
      {
        day: "Wednesday",
        focus: "Rest + Light Walk",
        tag: "RECOVER",
        exercises: [
          "30 min steady walk",
          "Foam roll — 15 min",
          "Stretch hamstrings, chest, shoulders",
          "No weights — full recovery day",
        ]
      },
      {
        day: "Thursday",
        focus: "Shoulders + Traps",
        tag: "DELTS",
        exercises: [
          "Push Press (Barbell) — 4×8",
          "Cable Lateral Raise — 5×20 (both arms)",
          "DB Arnold Press — 4×10",
          "Reverse Pec Deck — 4×20",
          "Upright Row — 3×12",
          "Heavy Barbell Shrugs — 4×15",
        ]
      },
      {
        day: "Friday",
        focus: "Legs",
        tag: "LEGS",
        exercises: [
          "Front Squat — 4×8 (quad focus)",
          "Leg Press — 4×15 (high reps)",
          "Romanian Deadlift — 4×10",
          "Leg Extension — 3×15",
          "Seated Leg Curl — 4×12",
          "Standing Calf Raise — 5×20",
        ]
      },
      {
        day: "Saturday",
        focus: "Arms (Biceps + Triceps)",
        tag: "ARMS",
        exercises: [
          "Barbell Curl — 5×8 (go heavy)",
          "Incline DB Curl — 4×12",
          "Cable Curl — 3×15 each arm",
          "Close Grip Bench Press — 5×8 (go heavy)",
          "Skull Crusher — 4×10",
          "Overhead Rope Extension — 3×15",
          "Reverse Curl — 3×12 (forearm detail)",
        ]
      },
      {
        day: "Sunday",
        focus: "Full Rest",
        tag: "REST",
        exercises: [
          "Complete rest",
          "Meal prep for the week",
          "Weekly weigh-in review",
          "Plan next week's progressive overload targets",
        ]
      },
    ],
    supplements: ["Whey Protein", "Creatine 5g", "Fish Oil 3g", "Multivitamin", "Zinc + Magnesium (before bed)"],
    tips: ["Calories go up — don't panic, this builds muscle", "Focus on progressive overload — beat last week's numbers", "Muscles look fuller now (creatine + more carbs)", "Weekly photos every Saturday morning"],
    milestone: "By end of Month 4: Chest looks thick and full. Shoulders are capped. Visible abs. Arms 14–15 inch range."
  },
  {
    number: 5,
    title: "Aesthetic Muscle Building",
    subtitle: "Volume, depth, and that 3D look",
    color: "#F4A261",
    target: "Gain 0.5–1 kg lean muscle | BF stays ~12–13%",
    calories: "2450 kcal",
    protein: "180g",
    carbs: "260g",
    fat: "72g",
    cardio: "2x/week · 25 min LISS only",
    focus: "Pure hypertrophy. Chase the pump. Build the depth you want.",
    meals: [
      { time: "7:00 AM", meal: "Oats 80g + 2 whole eggs + whey 20g mixed in" },
      { time: "10:00 AM", meal: "40g whey + 1.5 banana (pre-workout fuel)" },
      { time: "1:00 PM", meal: "220g chicken + 1.25 cup rice + green vegetables" },
      { time: "4:00 PM", meal: "150g paneer + rice cake + fruit" },
      { time: "7:30 PM", meal: "220g lean beef/fish + 1 cup rice + salad" },
      { time: "10:00 PM", meal: "30g casein + 15 almonds" },
    ],
    training: [
      {
        day: "Monday",
        focus: "Chest + Triceps",
        tag: "PUSH",
        exercises: [
          "Incline Bench Press — 5×10 (hypertrophy focused)",
          "Flat DB Press — 4×12",
          "Cable Flyes High-to-Low — 4×15 (squeeze at peak)",
          "Pec Deck — 3×20 (pump finisher)",
          "SUPERSET: Dips + Close Grip Bench — 4×12+10",
          "Overhead Rope Extension — 4×15",
          "Push-up Burnout — 3×MAX",
        ]
      },
      {
        day: "Tuesday",
        focus: "Back + Biceps",
        tag: "PULL",
        exercises: [
          "Weighted Pull-ups — 5×8",
          "Close Grip Lat Pulldown — 4×12",
          "Single Arm DB Row — 4×12 each",
          "Straight Arm Pulldown — 4×15",
          "SUPERSET: EZ Bar Curl + Hammer Curl — 4×12+12",
          "Incline DB Curl — 3×15",
          "Cable Curl — 3×20 (pump finisher)",
        ]
      },
      {
        day: "Wednesday",
        focus: "Cardio + Abs",
        tag: "CARDIO",
        exercises: [
          "25 min bike (Zone 2 — conversational pace)",
          "Cable Crunch — 4×20",
          "Hanging Knee Raise — 4×15",
          "Side Plank — 3×45s each side",
          "Ab Rollout — 3×10",
        ]
      },
      {
        day: "Thursday",
        focus: "Shoulders + Traps",
        tag: "DELTS",
        exercises: [
          "Seated Military DB Press — 4×10",
          "Lateral Raise — 6×20 (SIX sets — this builds wide shoulders)",
          "Cable Front Raise — 3×15",
          "Rear Delt DB Raise — 4×20",
          "Face Pull — 4×20",
          "Heavy Shrugs — 4×15",
        ]
      },
      {
        day: "Friday",
        focus: "Legs",
        tag: "LEGS",
        exercises: [
          "High Bar Back Squat — 5×10",
          "Walking Lunge — 4×12 each leg",
          "Leg Extension — 4×15",
          "Lying Leg Curl — 4×12",
          "Hack Squat — 3×12",
          "Standing Calf Raise — 5×25",
        ]
      },
      {
        day: "Saturday",
        focus: "Arms (Biceps + Triceps)",
        tag: "ARMS",
        exercises: [
          "EZ Bar Curl — 5×10 (main lift)",
          "Incline DB Curl — 4×12",
          "Spider Curl — 3×15 (peak contraction)",
          "Cable Bicep Curl — 3×20",
          "Close Grip Bench — 4×10",
          "Skullcrusher — 4×12",
          "Overhead Rope Extension — 3×15",
          "Reverse Curl — 3×12 (forearm pump)",
        ]
      },
      {
        day: "Sunday",
        focus: "Rest",
        tag: "REST",
        exercises: [
          "Full rest day",
          "Mobility work (optional 20 min)",
          "Meal prep",
          "Sleep 8+ hours",
        ]
      },
    ],
    supplements: ["Whey Protein", "Creatine 5g", "Fish Oil 3g", "Multivitamin", "Pre-workout: black coffee + banana"],
    tips: ["Chase the pump — squeeze at peak contraction every rep", "Rest 60–90s for isolation, 2–3 min for compounds", "Carbs fill your muscles — eat them on training days", "Take 1 deload week this month (50% intensity)"],
    milestone: "By end of Month 5: Chest has clear depth. Delts are round. Arms look full. Back has V-taper. THIS is near goal physique."
  },
  {
    number: 6,
    title: "Peak Condition & Refinement",
    subtitle: "Final push — achieve your goal physique",
    color: "#06D6A0",
    target: "Final cut to ~10–11% BF | Goal physique ACHIEVED",
    calories: "2200 kcal (mini cut to reveal final abs)",
    protein: "185g",
    carbs: "210g",
    fat: "65g",
    cardio: "4x/week · 35 min (3 LISS + 1 HIIT)",
    focus: "Final reveal. Etch in the definition. This is the transformation.",
    meals: [
      { time: "6:30 AM", meal: "Fasted walk 30 min + black coffee" },
      { time: "8:00 AM", meal: "6 egg whites + spinach omelette + coffee" },
      { time: "11:00 AM", meal: "40g whey + 1 banana (pre-workout)" },
      { time: "2:00 PM", meal: "220g chicken + ¾ cup rice + broccoli" },
      { time: "5:00 PM", meal: "150g Greek yogurt + berries" },
      { time: "8:00 PM", meal: "220g white fish + asparagus + salad (no carbs)" },
      { time: "10:30 PM", meal: "30g casein shake" },
    ],
    training: [
      {
        day: "Monday",
        focus: "Chest + Triceps",
        tag: "PUSH",
        exercises: [
          "Flat Bench Press — 4×8 (maintain strength in cut)",
          "Incline DB Press — 4×10",
          "Cable Crossover — 4×15",
          "Pec Deck — 3×20",
          "SUPERSET: Weighted Dips + Overhead Extension — 4×12+12",
          "Rope Pushdown — 4×20 (finisher)",
        ]
      },
      {
        day: "Tuesday",
        focus: "Back + Biceps",
        tag: "PULL",
        exercises: [
          "Deadlift — 3×5 (keep it heavy even in cut)",
          "Weighted Pull-ups — 4×8",
          "Barbell Row — 4×10",
          "Straight Arm Pulldown — 3×15",
          "SUPERSET: Barbell Curl + Incline DB Curl — 4×10+12",
          "Cable Curl — 3×20",
        ]
      },
      {
        day: "Wednesday",
        focus: "HIIT + Core",
        tag: "CARDIO",
        exercises: [
          "20 min HIIT (40s on / 20s off)",
          "10 min steady cool down walk",
          "Hanging Leg Raises — 4×20",
          "Russian Twist — 4×20 each side",
          "Plank — 3×60s",
        ]
      },
      {
        day: "Thursday",
        focus: "Shoulders + Traps",
        tag: "DELTS",
        exercises: [
          "Overhead Press — 4×8",
          "Lateral Raise — 6×20 (maintain shoulder width)",
          "Rear Delt Machine — 5×20",
          "Face Pulls — 4×20",
          "Upright Row — 3×12",
          "Heavy Shrugs — 4×15",
        ]
      },
      {
        day: "Friday",
        focus: "Legs",
        tag: "LEGS",
        exercises: [
          "Squat — 4×8",
          "Leg Press — 4×15",
          "Romanian Deadlift — 3×10",
          "Leg Extension — 3×15",
          "Leg Curl — 4×12",
          "Calf Raise — 6×25",
        ]
      },
      {
        day: "Saturday",
        focus: "Arms (Biceps + Triceps)",
        tag: "ARMS",
        exercises: [
          "Barbell Curl — 4×10",
          "SUPERSET: Hammer Curl + Rope Pushdown — 4×12+12",
          "Spider Curl — 3×15",
          "Cable Curl — 3×20",
          "Skullcrusher — 4×10",
          "Close Grip Bench — 3×10",
          "Reverse Curl — 3×12",
        ]
      },
      {
        day: "Sunday",
        focus: "Rest + Final Photos",
        tag: "REST",
        exercises: [
          "TAKE TRANSFORMATION PHOTOS TODAY",
          "Compare with Month 1 starting photos",
          "Full rest — celebrate your hard work",
          "Plan your next phase (maintain or bulk)",
        ]
      },
    ],
    supplements: ["Whey Protein", "Creatine 5g", "Fish Oil 3g", "Multivitamin", "Electrolytes (sodium/potassium)"],
    tips: ["Final 2 weeks: reduce sodium intake to look dryer", "Increase water to 5L/day then taper last 2 days", "Get 8–9 hours sleep — crucial for final look", "Take final photos in same lighting as your start photos"],
    milestone: "GOAL ACHIEVED: ~10–12% body fat. Full chest. Capped shoulders. Visible abs. Arms with size + definition. This IS your goal physique."
  }
];

const weeklyChecklist = [
  "Weigh yourself (Monday morning, fasted)",
  "Take weekly progress photo",
  "Log all meals in app",
  "Hit protein target every day",
  "Complete all 6 training sessions",
  "Sleep 7–8 hours minimum",
  "Drink 3–4L water daily",
  "Prepare meals for the week (Sunday)"
];

const tagColors = {
  "PUSH": "#FF6B35",
  "PULL": "#E63946",
  "ARMS": "#7B2D8B",
  "DELTS": "#F4A261",
  "LEGS": "#2EC4B6",
  "CARDIO": "#06D6A0",
  "RECOVER": "#555",
  "REST": "#333",
};

export default function FitnessPlan() {
  const [activeMonth, setActiveMonth] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const m = months[activeMonth];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      color: "#E8E8E8",
      fontFamily: "'Georgia', serif",
      paddingBottom: 60
    }}>
      {/* Hero Header */}
      <div style={{
        background: `linear-gradient(135deg, #0A0A0F 0%, #1a1a2e 50%, #0A0A0F 100%)`,
        borderBottom: `3px solid ${m.color}`,
        padding: "36px 20px 24px",
        textAlign: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(10px)"
      }}>
        <div style={{ fontSize: 10, letterSpacing: 6, color: "#666", textTransform: "uppercase", marginBottom: 6 }}>
          6-Month Transformation Blueprint
        </div>
        <h1 style={{
          fontSize: "clamp(20px, 5vw, 34px)",
          fontWeight: 900,
          margin: "0 0 4px",
          background: `linear-gradient(90deg, ${m.color}, #fff)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: -1
        }}>
          75KG → GOAL PHYSIQUE
        </h1>
        <div style={{ fontSize: 11, color: "#555", letterSpacing: 2 }}>5'5" · 75KG · CUTTING → LEAN + MUSCULAR</div>
      </div>

      {/* Month Selector */}
      <div style={{ display: "flex", overflowX: "auto", gap: 8, padding: "18px 16px", scrollbarWidth: "none" }}>
        {months.map((mo, i) => (
          <button key={i} onClick={() => { setActiveMonth(i); setActiveTab("overview"); }} style={{
            flex: "0 0 auto",
            padding: "9px 18px",
            borderRadius: 30,
            border: activeMonth === i ? `2px solid ${mo.color}` : "2px solid #222",
            background: activeMonth === i ? mo.color + "22" : "transparent",
            color: activeMonth === i ? mo.color : "#555",
            fontFamily: "Georgia, serif",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s",
            whiteSpace: "nowrap"
          }}>
            Month {mo.number}
          </button>
        ))}
      </div>

      <div style={{ padding: "0 16px", maxWidth: 720, margin: "0 auto" }}>

        {/* Month Card */}
        <div style={{
          background: `linear-gradient(135deg, ${m.color}15, ${m.color}05)`,
          border: `1px solid ${m.color}40`,
          borderRadius: 20,
          padding: "22px 18px",
          marginBottom: 14
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <div style={{
              width: 46, height: 46, borderRadius: 12,
              background: m.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 20, fontWeight: 900, color: "#000", flexShrink: 0
            }}>{m.number}</div>
            <div>
              <div style={{ fontSize: 10, color: m.color, letterSpacing: 3, textTransform: "uppercase" }}>Month {m.number}</div>
              <div style={{ fontSize: 20, fontWeight: 900, lineHeight: 1.1 }}>{m.title}</div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: "#888", fontStyle: "italic", marginBottom: 14 }}>{m.subtitle}</div>
          <div style={{
            background: m.color + "20", border: `1px solid ${m.color}60`,
            borderRadius: 10, padding: "10px 14px",
            fontSize: 13, color: m.color, fontWeight: 700
          }}>🎯 TARGET: {m.target}</div>
        </div>

        {/* Split Summary for this month */}
        <div style={{
          background: "#111", borderRadius: 16, padding: "16px 18px", marginBottom: 14,
          border: "1px solid #1a1a1a"
        }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 12 }}>Weekly Split</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {m.training.map((day, i) => (
              <div key={i} style={{
                flex: "0 0 auto",
                background: (tagColors[day.tag] || "#333") + "20",
                border: `1px solid ${(tagColors[day.tag] || "#333")}50`,
                borderRadius: 8,
                padding: "6px 10px",
                textAlign: "center"
              }}>
                <div style={{ fontSize: 9, color: "#555", letterSpacing: 1 }}>{day.day.slice(0,3).toUpperCase()}</div>
                <div style={{ fontSize: 10, fontWeight: 800, color: tagColors[day.tag] || "#555", marginTop: 2 }}>{day.tag}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 18, overflowX: "auto", scrollbarWidth: "none" }}>
          {["overview", "nutrition", "training", "tips"].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              flex: "0 0 auto",
              padding: "8px 16px",
              borderRadius: 20,
              border: activeTab === tab ? `1px solid ${m.color}` : "1px solid #2a2a2a",
              background: activeTab === tab ? m.color : "#111",
              color: activeTab === tab ? "#000" : "#666",
              fontFamily: "Georgia, serif",
              fontSize: 12, fontWeight: 700,
              cursor: "pointer",
              textTransform: "capitalize", letterSpacing: 1
            }}>{tab}</button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <div style={{ background: "#111", borderRadius: 16, padding: 18, marginBottom: 14 }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 14 }}>Daily Macros</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
                {[
                  { label: "Calories", val: m.calories, color: m.color },
                  { label: "Protein", val: m.protein, color: "#E63946" },
                  { label: "Carbs", val: m.carbs, color: "#F4A261" },
                  { label: "Fat", val: m.fat, color: "#2EC4B6" }
                ].map(item => (
                  <div key={item.label} style={{
                    background: item.color + "15", border: `1px solid ${item.color}40`,
                    borderRadius: 12, padding: "12px 6px", textAlign: "center"
                  }}>
                    <div style={{ fontSize: 15, fontWeight: 900, color: item.color }}>{item.val}</div>
                    <div style={{ fontSize: 9, color: "#555", marginTop: 2, letterSpacing: 1 }}>{item.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
              <div style={{ background: "#111", borderRadius: 14, padding: 16 }}>
                <div style={{ fontSize: 10, color: "#555", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Cardio</div>
                <div style={{ fontSize: 12, color: "#ccc", lineHeight: 1.5 }}>{m.cardio}</div>
              </div>
              <div style={{ background: "#111", borderRadius: 14, padding: 16 }}>
                <div style={{ fontSize: 10, color: "#555", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>Focus</div>
                <div style={{ fontSize: 12, color: "#ccc", lineHeight: 1.5 }}>{m.focus}</div>
              </div>
            </div>
            <div style={{
              background: `linear-gradient(135deg, ${m.color}20, transparent)`,
              border: `1px solid ${m.color}50`, borderRadius: 16, padding: 18
            }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: m.color, textTransform: "uppercase", marginBottom: 8 }}>⚡ End of Month Milestone</div>
              <div style={{ fontSize: 14, color: "#ddd", lineHeight: 1.6 }}>{m.milestone}</div>
            </div>
          </div>
        )}

        {/* NUTRITION */}
        {activeTab === "nutrition" && (
          <div>
            <div style={{ background: "#111", borderRadius: 16, padding: 20, marginBottom: 14 }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 16 }}>Daily Meal Plan</div>
              {m.meals.map((meal, i) => (
                <div key={i} style={{
                  display: "flex", gap: 14, padding: "13px 0",
                  borderBottom: i < m.meals.length - 1 ? "1px solid #181818" : "none"
                }}>
                  <div style={{ flex: "0 0 62px", fontSize: 12, fontWeight: 700, color: m.color }}>{meal.time}</div>
                  <div style={{ fontSize: 13, color: "#ccc", lineHeight: 1.5 }}>{meal.meal}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#111", borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 14 }}>Supplements</div>
              {m.supplements.map((s, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 0",
                  borderBottom: i < m.supplements.length - 1 ? "1px solid #181818" : "none"
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: m.color, flexShrink: 0 }} />
                  <div style={{ fontSize: 13, color: "#ccc" }}>{s}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TRAINING */}
        {activeTab === "training" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {m.training.map((day, i) => {
              const tc = tagColors[day.tag] || "#555";
              const isRest = day.tag === "REST" || day.tag === "RECOVER" || day.tag === "CARDIO";
              return (
                <div key={i} style={{
                  background: "#111",
                  borderRadius: 16,
                  padding: 18,
                  borderLeft: `4px solid ${isRest ? "#222" : tc}`
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 900, color: "#fff" }}>{day.day}</div>
                      <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{day.focus}</div>
                    </div>
                    <div style={{
                      background: tc + "20", border: `1px solid ${tc}50`,
                      borderRadius: 8, padding: "4px 10px",
                      fontSize: 10, fontWeight: 800, color: tc, letterSpacing: 2
                    }}>{day.tag}</div>
                  </div>
                  {day.exercises.map((ex, j) => (
                    <div key={j} style={{
                      display: "flex", alignItems: "flex-start", gap: 10,
                      padding: "7px 0",
                      borderBottom: j < day.exercises.length - 1 ? "1px solid #181818" : "none"
                    }}>
                      <div style={{
                        flex: "0 0 20px", height: 20, borderRadius: 5,
                        background: isRest ? "#1a1a1a" : tc + "25",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 9, fontWeight: 800, color: isRest ? "#444" : tc
                      }}>{j + 1}</div>
                      <div style={{ fontSize: 13, color: "#bbb", lineHeight: 1.4 }}>{ex}</div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* TIPS */}
        {activeTab === "tips" && (
          <div>
            <div style={{ background: "#111", borderRadius: 16, padding: 20, marginBottom: 14 }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 14 }}>Month {m.number} Tips</div>
              {m.tips.map((tip, i) => (
                <div key={i} style={{
                  display: "flex", gap: 12, padding: "11px 0",
                  borderBottom: i < m.tips.length - 1 ? "1px solid #181818" : "none",
                  alignItems: "flex-start"
                }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 6,
                    background: m.color + "30", color: m.color,
                    fontSize: 11, fontWeight: 900,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0
                  }}>{i + 1}</div>
                  <div style={{ fontSize: 13, color: "#ccc", lineHeight: 1.6 }}>{tip}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "#111", borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 14 }}>Weekly Non-Negotiables</div>
              {weeklyChecklist.map((item, i) => (
                <div key={i} style={{
                  display: "flex", gap: 12, padding: "8px 0",
                  borderBottom: i < weeklyChecklist.length - 1 ? "1px solid #181818" : "none",
                  alignItems: "center"
                }}>
                  <div style={{ width: 18, height: 18, border: `2px solid ${m.color}`, borderRadius: 4, flexShrink: 0 }} />
                  <div style={{ fontSize: 13, color: "#bbb" }}>{item}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Timeline */}
        <div style={{ marginTop: 22, background: "#111", borderRadius: 16, padding: 20 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 16 }}>6-Month Roadmap</div>
          <div style={{ position: "relative", paddingBottom: 30 }}>
            <div style={{ position: "absolute", top: 11, left: 11, right: 11, height: 2, background: "#1a1a1a", zIndex: 0 }} />
            <div style={{
              position: "absolute", top: 11, left: 11, height: 2, zIndex: 1,
              background: `linear-gradient(90deg, ${months[0].color}, ${months[activeMonth].color})`,
              width: `${(activeMonth / 5) * 100}%`,
              transition: "width 0.4s ease"
            }} />
            <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
              {months.map((mo, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
                  onClick={() => { setActiveMonth(i); setActiveTab("overview"); }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: i <= activeMonth ? mo.color : "#1a1a1a",
                    border: `2px solid ${i <= activeMonth ? mo.color : "#333"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, fontWeight: 900, color: i <= activeMonth ? "#000" : "#555",
                    cursor: "pointer", transition: "all 0.2s"
                  }}>{mo.number}</div>
                  <div style={{ fontSize: 9, color: i === activeMonth ? mo.color : "#444", letterSpacing: 0.5, position: "absolute", top: 30 }}>M{mo.number}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{
            padding: "12px 16px",
            background: m.color + "10",
            borderRadius: 10,
            display: "flex", justifyContent: "space-between", alignItems: "center"
          }}>
            <div>
              <div style={{ fontSize: 9, color: "#555", letterSpacing: 2 }}>START</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#ccc" }}>75kg · ~25% BF</div>
            </div>
            <div style={{ fontSize: 22, color: m.color }}>→</div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 9, color: "#555", letterSpacing: 2 }}>GOAL (6 MONTHS)</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: m.color }}>~67kg · ~10% BF</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
