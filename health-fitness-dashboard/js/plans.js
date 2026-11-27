// Your coaching content: workouts, running plan, nutrition plan, grocery list.
// This is reference content rendered in the "Plans" tab. Edit freely as your coach adjusts things.
window.PLANS = {

  // Rebuilt from her "Workout Plan V2" PDF — PCOS/insulin-resistance focused, APT
  // (anterior pelvic tilt) correction built in, 3 gym days/week + 2 active-rest walk
  // days + 1 run day + 1 full rest day.
  workouts: {
    // Daily, before every session — not just gym days.
    aptRoutine: {
      title: "Anterior Pelvic Tilt (APT) — Fix It First",
      timing: "Daily · 10 min · Mat + resistance band · Before every session",
      note: "Tight hip flexors + weak glutes + weak deep core tip your pelvis forward — that's the belly-poke-out-even-when-thin look and the tight lower back. Fix the imbalance and the tilt corrects itself. Do this every day, not just gym days.",
      exercises: [
        { exercise: "Hip Flexor Lunge Stretch", target: "Hip flexors (tight — KEY)", sets: "1 ea side", reps: "45 sec hold", rest: "—", cue: "Kneeling lunge, push hips forward gently, tuck pelvis under. The #1 APT fix — never skip it." },
        { exercise: "90/90 Hip Stretch", target: "Hip flexors, glute med", sets: "1 ea side", reps: "45 sec hold", rest: "—", cue: "Both legs at 90°, torso upright, lean slightly over front shin. Hips stay level." },
        { exercise: "Dead Bug", target: "Deep core (TVA)", sets: "3", reps: "8 ea side", rest: "30 sec", cue: "Lower back FLAT the entire time — exhale hard before moving. If back lifts, make the movement smaller." },
        { exercise: "Glute Bridge", target: "Glutes, posterior chain", sets: "3", reps: "15", rest: "30 sec", cue: "Drive through heels, squeeze glutes hard at top, hold 2 sec." },
        { exercise: "Resistance Band Clamshell", target: "Glute med, outer hip", sets: "2 ea side", reps: "15", rest: "30 sec", cue: "Band above knees, side-lying. Open top knee without rotating your pelvis." },
        { exercise: "Hollow Body Hold", target: "Anterior core, APT correction", sets: "3", reps: "20-30 sec hold", rest: "30 sec", cue: "Press lower back into the floor — if it lifts, raise legs higher. This is the opposite of APT." },
        { exercise: "Cat-Cow", target: "Spine mobility, lower back", sets: "1", reps: "10 rounds", rest: "—", cue: "Slow and deliberate — inhale on cow, exhale on cat. Do this one last." },
      ],
    },
    warmup: {
      title: "Pre-Workout Warm-Up",
      timing: "10 min · Every session · Non-negotiable",
      note: "Increases strength 10-15% and cuts injury risk 50%. The incline treadmill walk starts glucose uptake in your legs before you even touch a weight.",
      exercises: [
        { exercise: "Treadmill Walk (incline 2-3)", sets: "1", reps: "5 min", cue: "Brisk walk, not a stroll — incline activates glutes and calves." },
        { exercise: "Leg Swings (front/back)", sets: "1", reps: "10 ea leg", cue: "Loose and controlled, hold the wall for balance." },
        { exercise: "Leg Swings (side to side)", sets: "1", reps: "10 ea leg", cue: "Opens hip flexors and groin." },
        { exercise: "Hip Circles", sets: "1", reps: "10 ea direction", cue: "Big slow circles, hands on hips." },
        { exercise: "Arm Circles", sets: "1", reps: "10 ea way", cue: "Big slow circles forward then backward." },
        { exercise: "Bodyweight Squats", sets: "1", reps: "10", cue: "Slow and controlled, sit back like a chair." },
        { exercise: "Glute Bridges (no weight)", sets: "1", reps: "12", cue: "Push hips up, squeeze glutes hard at top — activates them before training." },
        { exercise: "Cat-Cow", sets: "1", reps: "8 rounds", cue: "Mobilises the lumbar spine stiffened by sitting." },
      ],
    },
    coreEngagementGuide: [
      "Brace — imagine someone's about to punch your stomach, tighten your abs to protect yourself.",
      "Breathe — never hold your breath. Exhale on effort, inhale on return.",
      "Neutral spine — a small natural curve in your lower back, not flat, not arched.",
      "Ribs down — pull your lower ribs down slightly. This stops the lower back arching (that's APT).",
      "Test it — hand on belly, hand on lower back, brace, feel your belly go slightly in and firm. That's correct activation.",
    ],
    stretchLibrary: {
      timing: "10-12 min · Yoga mat · After every session · Reduces soreness 30%",
      note: "Stretching while warm is when you gain real flexibility — these also directly counter sitting all day and support your APT correction. For insulin resistance, cooldown keeps glucose uptake elevated longer after you finish.",
      lowerBody: [
        { exercise: "Hip Flexor Lunge Stretch", hold: "45 sec ea side", cue: "Your most important stretch — directly corrects APT, every session, no exceptions." },
        { exercise: "Standing Quad Stretch", hold: "40 sec ea side", cue: "Squeeze the glute of the stretching leg to deepen it." },
        { exercise: "Seated Hamstring Stretch", hold: "45 sec both", cue: "Hinge from the hips, not the back, reach toward your toes." },
        { exercise: "Pigeon Pose / Figure-4", hold: "50 sec ea side", cue: "Loosens glutes so they can activate properly." },
        { exercise: "90/90 Hip Stretch", hold: "45 sec ea side", cue: "Torso upright, hips stay level." },
        { exercise: "Calf Stretch (straight leg)", hold: "40 sec ea leg", cue: "Hands on wall, back heel flat, leg straight." },
        { exercise: "Calf Stretch (bent knee)", hold: "40 sec ea leg", cue: "Same position, bend the back knee slightly — targets the Achilles." },
        { exercise: "Child's Pose", hold: "60 sec", cue: "Decompresses the spine after loading." },
      ],
      upperBody: [
        { exercise: "Chest Opener", hold: "30 sec", cue: "Clasp hands behind back, squeeze shoulder blades, lift chest." },
        { exercise: "Cross-Body Shoulder Stretch", hold: "30 sec ea side", cue: "Pull one arm across chest with the opposite hand." },
        { exercise: "Thread the Needle", hold: "30 sec ea side", cue: "On all fours, thread one arm under your body, rotate torso." },
        { exercise: "Neck Side Stretch", hold: "20 sec ea side", cue: "Tilt ear to shoulder gently — never pull." },
        { exercise: "Doorway / Band Chest Stretch", hold: "30 sec", cue: "Band behind you at waist height, gently pull and lift." },
        { exercise: "Cat-Cow Spine Mobilisation", hold: "8 rounds", cue: "Slow and deliberate — feel every vertebra move." },
      ],
    },
    bandRoutine: {
      title: "Resistance Band Routine — Home / Rest Days",
      timing: "No gym needed · 15-20 min · Mat + band · Active recovery days",
      note: "Use on Tuesday/Thursday rest-walk days if you want extra activation, or whenever you can't make the gym. Supports APT correction and adds glucose-disposing glute work.",
      exercises: [
        { exercise: "Band Glute Bridge", target: "Glutes, hamstrings", sets: "3", reps: "15", rest: "30 sec", cue: "Push knees outward against the band the whole time, 2-sec hold at top." },
        { exercise: "Band Clamshell", target: "Glute medius, outer hip", sets: "2 ea side", reps: "15", rest: "30 sec", cue: "Side-lying, open top knee without rotating your pelvis." },
        { exercise: "Band Lateral Walk", target: "Hip abductors, glute med", sets: "2 ea way", reps: "12", rest: "30 sec", cue: "Slight squat, keep tension in the band the whole time, chest tall." },
        { exercise: "Band Donkey Kick", target: "Glutes", sets: "2 ea side", reps: "15", rest: "30 sec", cue: "Kick straight back and up, hold the squeeze 1 sec." },
        { exercise: "Band Pull-Apart", target: "Rear delts, posture", sets: "3", reps: "15", rest: "20 sec", cue: "Pull apart to chest, squeeze shoulder blades — fixes rounded desk shoulders." },
        { exercise: "Band Good Morning", target: "Hamstrings, lower back", sets: "2", reps: "12", rest: "30 sec", cue: "Band around neck, hinge at the hips, push them back." },
        { exercise: "Band Pallof Press", target: "Core, obliques, waist", sets: "2 ea side", reps: "10", rest: "30 sec", cue: "Press straight out, resist the band pulling you sideways." },
        { exercise: "Band Dead Bug", target: "Deep core (TVA)", sets: "2 ea side", reps: "8", rest: "30 sec", cue: "Lower back flat throughout, press up against band tension." },
      ],
    },

    mon: {
      title: "Lower Body A — Glute Focus",
      timing: "45-50 min · Gym",
      note: "Most important session of the week — glutes + hamstrings are your largest muscle group. Maximum glucose disposal, direct attack on insulin resistance and belly fat. Never skip.",
      blocks: [
        { exercise: "Hip Thrust (Barbell or DB)", target: "Glutes — PRIMARY", sets: "4", reps: "8-10", rest: "90 sec", cue: "Drive through heels, squeeze glutes hard at top for 1 full second. #1 exercise — never cut this, do all 4 sets." },
        { exercise: "Romanian Deadlift (DB)", target: "Hamstrings, glutes", sets: "3", reps: "10-12", rest: "75 sec", cue: "Push hips back, not bending at the waist — weights stay close to your shins." },
        { exercise: "Leg Press (Machine)", target: "Quads, glutes", sets: "3", reps: "12-15", rest: "75 sec", cue: "Lower to 90°, no deeper if your lower back lifts off the pad." },
        { exercise: "Cable Kickback / Donkey Kick", target: "Glute squeeze", sets: "3", reps: "15 ea", rest: "60 sec", cue: "Controlled only — don't swing the leg." },
        { exercise: "Hip Abduction (Machine)", target: "Outer glutes (glute med)", sets: "3", reps: "15-20", rest: "60 sec", cue: "No momentum, slow on the way back in, sit tall." },
        { exercise: "Seated / Lying Hamstring Curl", target: "Hamstrings", sets: "3", reps: "12-15", rest: "60 sec", cue: "Pause 1 sec at the bottom, lower in 2 full seconds." },
        { exercise: "Standing Calf Raise", target: "Calves", sets: "3", reps: "15-20", rest: "45 sec", cue: "Hold 2 sec at top, lower slowly in 3 seconds." },
        { exercise: "Lateral Band Walk", target: "Hip abductors, outer glutes", sets: "3", reps: "12 ea way", rest: "45 sec", cue: "Keep tension in the band — don't let knees cave in." },
      ],
      cooldown: "Walk 10 min, then the full stretch routine, then eat within 45 minutes.",
    },
    tue: {
      title: "Upper Body A + Core + APT",
      timing: "45-50 min · Gym",
      note: "Builds a defined back, toned arms, and shoulder width. Core work at the end targets the deep stabiliser muscles tied to insulin sensitivity.",
      blocks: [
        { exercise: "Lat Pulldown (Machine)", target: "Back width, lats", sets: "4", reps: "8-10", rest: "90 sec", cue: "Pull to upper chest (not behind neck), squeeze shoulder blades down and together." },
        { exercise: "Dumbbell Shoulder Press", target: "Shoulders (all heads)", sets: "3", reps: "10-12", rest: "75 sec", cue: "Press straight up without arching your lower back." },
        { exercise: "Seated Cable Row", target: "Mid-back, biceps", sets: "3", reps: "10-12", rest: "75 sec", cue: "Pull to your belly button, keep torso still — no rocking." },
        { exercise: "Lateral Raises (DB)", target: "Side deltoids", sets: "3", reps: "12-15", rest: "60 sec", cue: "Lead with elbows, raise to shoulder height only, lower in 2 full seconds." },
        { exercise: "Dumbbell Bicep Curl", target: "Biceps", sets: "3", reps: "12", rest: "60 sec", cue: "Elbows pinned to your sides, full range, slow 3-sec lower." },
        { exercise: "Tricep Rope Pushdown", target: "Triceps", sets: "3", reps: "12-15", rest: "60 sec", cue: "Elbows fixed at your sides, splay rope ends outward and squeeze at the bottom." },
        { exercise: "Face Pull (wide grip cable)", target: "Rear delts, rotator cuff", sets: "3", reps: "15", rest: "45 sec", cue: "Pull to your face, elbows flare out and back, hold 2 sec. Non-negotiable for desk posture." },
        { exercise: "Dead Bug (Core)", target: "Deep core, TVA", sets: "3", reps: "10 ea side", rest: "45 sec", cue: "Lower back flat the whole time — directly helps insulin resistance." },
      ],
      cooldown: "Full stretch routine. No cable machine for face pulls? Sub bent-over dumbbell rear delt fly.",
    },
    wed: {
      title: "Rest — Walk 20-30 min",
      type: "rest",
      note: "10 min walk after lunch and after dinner — non-negotiable on rest days. Post-meal walks lower blood glucose by up to 30%. Optional: the resistance band routine below.",
      blocks: [],
    },
    thu: {
      title: "Lower Body B — Quad Focus",
      timing: "45-50 min · Gym",
      note: "Second leg session — hitting legs twice weekly nearly doubles your weekly glucose disposal. The single most important structural change for insulin resistance and belly fat.",
      blocks: [
        { exercise: "Goblet Squat (DB)", target: "Quads, glutes", sets: "4", reps: "10-12", rest: "90 sec", cue: "Chest tall, sit down between your knees, drive knees out, 3-sec descent — don't drop." },
        { exercise: "Reverse Lunge (DB)", target: "Quads, glutes, balance", sets: "3", reps: "10 ea leg", rest: "75 sec", cue: "Step straight back, front knee tracks over your toes." },
        { exercise: "Bulgarian Split Squat (DB)", target: "Quads, glutes — tough!", sets: "3", reps: "8-10 ea", rest: "90 sec", cue: "Rear foot elevated, lower until front thigh is parallel. Take the full rest — this will burn." },
        { exercise: "Leg Extension (Machine)", target: "Quads isolation", sets: "3", reps: "15", rest: "60 sec", cue: "Hold 2 sec at top, 3-sec slow lower — the eccentric builds most muscle." },
        { exercise: "Sumo Squat (DB)", target: "Inner thighs, glutes", sets: "3", reps: "12-15", rest: "60 sec", cue: "Wide stance, toes out 45°, push knees out as you lower." },
        { exercise: "Glute Bridge (Weighted)", target: "Glutes, hamstrings", sets: "3", reps: "15", rest: "60 sec", cue: "Squeeze at the top for 2 full seconds." },
        { exercise: "Hollow Body Hold", target: "Core, anterior chain", sets: "3", reps: "20-30 sec hold", rest: "45 sec", cue: "Press lower back into the floor — if it lifts, raise legs higher." },
        { exercise: "Russian Twist (light weight)", target: "Obliques, waist", sets: "3", reps: "20 total", rest: "45 sec", cue: "Rotate from the waist, touch the weight to the floor each side." },
      ],
      cooldown: "Walk 10 min immediately, full stretch routine, foam roll glutes and IT band especially.",
    },
    fri: {
      title: "Upper Body B — Chest, Shoulders, Arms, Core",
      timing: "45 min · Gym",
      note: "Builds the pectoral muscles underneath the breast tissue for a natural lift — flat press for overall chest mass, incline press for the upper pec that creates the lift, fly for the full stretch. Face pulls and rear delt work pull shoulders back, which alone improves posture and lift.",
      blocks: [
        { exercise: "Dumbbell Chest Press (Bench)", target: "Chest, triceps", sets: "4", reps: "8-10", rest: "90 sec", cue: "Feet flat, arch naturally, dumbbells to chest, drive up and slightly inward — don't flare elbows too wide." },
        { exercise: "Arnold Press (DB)", target: "All 3 shoulder heads", sets: "3", reps: "10", rest: "75 sec", cue: "Palms face you at the start, rotate to palms away as you press up, reverse on the way down." },
        { exercise: "Incline Dumbbell Press — LIFT FOCUS", target: "Upper chest (KEY for lift)", sets: "3", reps: "10-12", rest: "75 sec", cue: "Bench at 30-45° only. Press up and slightly inward — this upper pec lifts the chest from underneath. Do NOT skip this one." },
        { exercise: "Hammer Curl (DB)", target: "Biceps, brachialis, forearms", sets: "3", reps: "12", rest: "60 sec", cue: "Neutral grip, elbows fixed, 3-sec lower builds the peak." },
        { exercise: "Overhead Tricep Extension (DB)", target: "Triceps (long head)", sets: "3", reps: "12", rest: "60 sec", cue: "One dumbbell, both hands, overhead — elbows point forward and stay close." },
        { exercise: "Cable Chest Fly / DB Fly", target: "Chest, shoulder", sets: "3", reps: "12-15", rest: "60 sec", cue: "Slight bend in elbows throughout — think hugging a tree. Squeeze chest at close, don't go too heavy." },
        { exercise: "Plank Hold", target: "Full core, shoulders", sets: "3", reps: "30-40 sec hold", rest: "45 sec", cue: "Forearms down, straight line, hips not raised not sagging. Squeeze glutes and core and quads together." },
        { exercise: "Pallof Press (anti-rotation cable)", target: "Core, obliques", sets: "3", reps: "10 ea side", rest: "45 sec", cue: "Stand sideways to the cable, press straight out, hold 2 sec. Resist it trying to rotate you — targets waist tightening." },
      ],
      cooldown: "Incline angle matters: 30-45° only — any steeper turns it into a shoulder exercise. Flat + incline together = complete chest development. No cable machine for Pallof press? Sub band Pallof press anchored to a door.",
    },
    sat: {
      title: "Run + Stretch",
      timing: "40-50 min · Outdoor / treadmill",
      note: "Follow this week's target from the 14-Week Running Plan below.",
      blocks: [],
      cooldown: "Post-run (non-negotiable): 3 min walk → 6 stretches (hip flexor, quad, hamstring, pigeon, both calves) → foam roll calves/IT band/glutes → eat protein + carbs within 45 min. This prevents every common running injury.",
    },
    sun: {
      title: "Rest — Meal Prep + Light Walk",
      type: "rest",
      note: "Full rest. Meal prep. 20 min walk after your biggest meal.",
      blocks: [],
    },

    // 3-session full-body alternative for weeks you can only manage 3 gym days instead of 4.
    // Not from the PDF (it only designs the 4-day split) — built from the same exercises
    // already in your plan above, recombined to hit everything in fewer sessions. Swap these
    // in on your normal gym days (e.g. Mon/Thu/Fri) and skip the rest that week.
    fullBody: {
      note: "On a week you can only get to the gym 3x, do these instead of the split sessions — each one hits legs, back, chest, and core so nothing gets skipped entirely. Same APT routine, warm-up, and stretch library apply exactly the same way.",
      sessions: [
        {
          title: "Full Body A — Glutes + Back Emphasis",
          timing: "45-50 min · Gym",
          blocks: [
            { exercise: "Hip Thrust (Barbell or DB)", target: "Glutes — PRIMARY", sets: "3", reps: "10-12", rest: "90 sec", cue: "Drive through heels, squeeze glutes hard at top for 1 full second." },
            { exercise: "Lat Pulldown (Machine)", target: "Back width, lats", sets: "3", reps: "10-12", rest: "75 sec", cue: "Pull to upper chest, squeeze shoulder blades down and together." },
            { exercise: "Romanian Deadlift (DB)", target: "Hamstrings, glutes", sets: "3", reps: "10", rest: "75 sec", cue: "Push hips back, not bending at the waist — weights stay close to your shins." },
            { exercise: "Dumbbell Shoulder Press", target: "Shoulders (all heads)", sets: "3", reps: "10-12", rest: "60 sec", cue: "Press straight up without arching your lower back." },
            { exercise: "Goblet Squat (DB)", target: "Quads, glutes", sets: "2", reps: "10-12", rest: "75 sec", cue: "Chest tall, sit down between your knees, drive knees out." },
            { exercise: "Dead Bug (Core)", target: "Deep core, TVA", sets: "3", reps: "10 ea side", rest: "45 sec", cue: "Lower back flat the whole time — exhale hard before moving." },
            { exercise: "Lateral Band Walk", target: "Hip abductors, outer glutes", sets: "2", reps: "12 ea way", rest: "45 sec", cue: "Keep tension in the band, don't let knees cave in." },
          ],
          cooldown: "Walk 10 min, full stretch routine, eat within 45 minutes.",
        },
        {
          title: "Full Body B — Quads + Chest Emphasis",
          timing: "45-50 min · Gym",
          blocks: [
            { exercise: "Leg Press (Machine)", target: "Quads, glutes", sets: "3", reps: "12-15", rest: "75 sec", cue: "Lower to 90°, no deeper if your lower back lifts off the pad." },
            { exercise: "Dumbbell Chest Press (Bench)", target: "Chest, triceps", sets: "3", reps: "8-10", rest: "90 sec", cue: "Dumbbells to chest, drive up and slightly inward." },
            { exercise: "Bulgarian Split Squat (DB)", target: "Quads, glutes", sets: "2", reps: "8-10 ea", rest: "90 sec", cue: "Rear foot elevated, lower until front thigh is parallel." },
            { exercise: "Seated Cable Row", target: "Mid-back, biceps", sets: "3", reps: "10-12", rest: "75 sec", cue: "Pull to your belly button, keep torso still." },
            { exercise: "Lateral Raises (DB)", target: "Side deltoids", sets: "2", reps: "12-15", rest: "60 sec", cue: "Lead with elbows, raise to shoulder height only." },
            { exercise: "Hollow Body Hold", target: "Core, anterior chain", sets: "3", reps: "20-30 sec hold", rest: "45 sec", cue: "Press lower back into the floor — if it lifts, raise legs higher." },
            { exercise: "Standing Calf Raise", target: "Calves", sets: "2", reps: "15-20", rest: "45 sec", cue: "Hold 2 sec at top, lower slowly in 3 seconds." },
          ],
          cooldown: "Walk 10 min, full stretch routine, foam roll glutes and IT band.",
        },
        {
          title: "Full Body C — Balance + Arms/Core Finisher",
          timing: "45-50 min · Gym",
          blocks: [
            { exercise: "Reverse Lunge (DB)", target: "Quads, glutes, balance", sets: "3", reps: "10 ea leg", rest: "75 sec", cue: "Step straight back, front knee tracks over your toes." },
            { exercise: "Face Pull (wide grip cable)", target: "Rear delts, rotator cuff", sets: "3", reps: "15", rest: "45 sec", cue: "Pull to your face, elbows flare out and back, hold 2 sec." },
            { exercise: "Hip Abduction (Machine)", target: "Outer glutes (glute med)", sets: "2", reps: "15-20", rest: "60 sec", cue: "No momentum, slow on the way back in." },
            { exercise: "Incline Dumbbell Press", target: "Upper chest", sets: "2", reps: "10-12", rest: "75 sec", cue: "Bench at 30-45°, press up and slightly inward." },
            { exercise: "Dumbbell Bicep Curl + Tricep Pushdown (superset)", target: "Biceps + triceps", sets: "2", reps: "12 ea", rest: "60 sec", cue: "Go straight from curls into pushdowns, rest after the pair." },
            { exercise: "Plank Hold", target: "Full core, shoulders", sets: "3", reps: "30-40 sec hold", rest: "45 sec", cue: "Straight line, hips not raised not sagging, squeeze everything." },
            { exercise: "Russian Twist (light weight)", target: "Obliques, waist", sets: "2", reps: "20 total", rest: "45 sec", cue: "Rotate from the waist, touch the weight to the floor each side." },
          ],
          cooldown: "Walk 10 min, full stretch routine.",
        },
      ],
    },

    progression: {
      note: "Progressive overload is the only rule that matters long-term — same weight, same reps, forever means nothing changes after week 3. Log every session: exercise | weight used | reps completed | how it felt.",
      weightRule: "Add weight ONLY when you complete ALL sets at the TOP of the rep range with perfect form and still feel like you could do 2 more reps. Dumbbells: go up 1 size (1-2kg). Machines: add 1 pin (2.5-5kg). If the new weight feels too heavy, drop back and add 1 extra rep instead — reps before weight.",
      phases: [
        { phase: "Learn Movements", weeks: "1-2", whatToDo: "Light weight, 100% focus on form. Don't push to failure. Record all weights used.", signs: "You complete all reps with good form and don't feel broken the next day." },
        { phase: "Build Confidence", weeks: "3-4", whatToDo: "Same weights as weeks 1-2, add 1 extra rep per set if possible. Focus on feeling the target muscle work.", signs: "You hit the top of the rep range consistently and feel the right muscle working." },
        { phase: "First Progression", weeks: "5-6", whatToDo: "All sets at the top of the rep range with good form? Add 0.5-2kg next session. Add a resistance band to all glute exercises.", signs: "First weight increases happen. Your lower back feels less tight — APT improving." },
        { phase: "Overload Begins", weeks: "7-8", whatToDo: "Progressive overload every 1-2 weeks. Keep a training log. Don't miss leg days.", signs: "Muscles feel genuinely worked, not just tired. Clothes starting to fit differently." },
        { phase: "Strength Building", weeks: "9-12", whatToDo: "Increase weights more regularly. Add 1 set to your main compound lifts (hip thrust, squat, press). You're no longer a beginner.", signs: "Noticeable strength vs week 1. People ask if you've lost weight. Lower back pain gone." },
        { phase: "Intermediate Transition", weeks: "Month 4+", whatToDo: "Start periodisation — heavier weeks followed by lighter deload weeks. Add Upper Body B as a 4th session if doing 3-day weeks.", signs: "Different body, different strength — you've built the foundation." },
      ],
    },

    pcosRules: {
      note: "Specific rules for insulin resistance / PCOS — the structural reason this plan looks the way it does.",
      rules: [
        { rule: "Never skip Lower Body sessions", why: "Leg muscles are your primary glucose disposal organs — missing one is like missing a medication dose." },
        { rule: "Walk 10 min after every meal", why: "Post-meal walks lower blood glucose by up to 30%." },
        { rule: "Keep sessions under 60 minutes", why: "Beyond 60 min, cortisol rises sharply and worsens insulin resistance + belly fat storage." },
        { rule: "Train after a light snack (evening training)", why: "A light protein snack 1.5h before keeps energy stable without spiking insulin." },
        { rule: "Do the APT routine daily", why: "Anterior pelvic tilt compresses abdominal organs and worsens insulin sensitivity." },
        { rule: "Don't do excessive cardio", why: "Long cardio raises cortisol — 2 runs/week at your current volume is the sweet spot." },
        { rule: "Prioritise sleep above all else", why: "3 nights of poor sleep worsens insulin resistance by 25%. 7-8 hours, non-negotiable." },
        { rule: "Track your weights every session", why: "Progressive overload is the mechanism that drives long-term insulin sensitivity improvement." },
        { rule: "Add resistance bands to all leg sessions", why: "Activates the glute medius — a large, often-underworked muscle with real glucose disposal." },
      ],
    },
  },

  // 14-week build to 10K from your 5K/45min base, from Workout Plan V2. Runs happen
  // Saturday only per the new weekly schedule (the plan's own header says "Wed + Sat" —
  // that looks like leftover text from an earlier version, since the Option A weekly
  // schedule only lists one run day. Flagged this for her to confirm; built for
  // Saturday-only in the meantime.
  runningPlan: {
    startNote: "14-week build to 10K. Plan starts the week you begin logging runs (Settings tab lets you set/override the start date). Breathing cue for intervals: in through the nose for 2 steps, out through the mouth for 2 steps — if you can't talk in full sentences, slow down.",
    weeks: [
      { week: 1, wed: "—", sat: "Run 2 min / Walk 1 min x 8 rounds (~25 min)", focus: "Foundation — get comfortable, pace doesn't matter, just complete it." },
      { week: 2, wed: "—", sat: "Run 2 min / Walk 1 min x 8 rounds (~25 min)", focus: "Foundation — same format, let it start feeling familiar." },
      { week: 3, wed: "—", sat: "Run 2 min / Walk 1 min x 8 rounds (~25 min)", focus: "Foundation — notice your breathing settling into the 2-2 rhythm." },
      { week: 4, wed: "—", sat: "Run 2 min / Walk 1 min x 8 rounds (~25 min)", focus: "Foundation — last week of this format before building." },
      { week: 5, wed: "—", sat: "Run 5 min / Walk 1 min x 5 rounds (~30 min)", focus: "Building — maintain the 2-2 breathing through the full 5-min intervals. This is where endurance builds." },
      { week: 6, wed: "—", sat: "Run 5 min / Walk 1 min x 5 rounds (~30 min)", focus: "Building — the 5-min stretches should start feeling more manageable." },
      { week: 7, wed: "—", sat: "Run 5 min / Walk 1 min x 5 rounds (~30 min)", focus: "Building — last week before continuous running." },
      { week: 8, wed: "—", sat: "Run 20 min non-stop (~25 min)", focus: "Continuous — belly breathing, run slow enough to hold a conversation. Aerobic base building." },
      { week: 9, wed: "—", sat: "Run 20 min non-stop (~25 min)", focus: "Continuous — same effort, let it get easier." },
      { week: 10, wed: "—", sat: "Run 20 min non-stop (~25 min)", focus: "Continuous — last week before stretching the distance." },
      { week: 11, wed: "—", sat: "25-30 min continuous, easy long-run pace", focus: "Race prep — nasal breathing where possible, trains breathing efficiency." },
      { week: 12, wed: "—", sat: "25-30 min continuous, easy long-run pace", focus: "Race prep — this is your long run, stay at an easy, conversational pace." },
      { week: 13, wed: "—", sat: "25-30 min continuous, easy long-run pace", focus: "Race prep — one more steady week at this volume." },
      { week: 14, wed: "—", sat: "25-30 min continuous — roughly 10K-ready depending on pace", focus: "By here you're running 25-30 min continuously without stopping. That's your 14-week build complete." },
    ],
  },

  // One-line coach note for the week — the Friday Routine (or a manual chat) updates this
  // after the check-in, so it reflects how the week actually went rather than staying generic.
  weeklyFocus: "No check-in reply again (and it was Thanksgiving week, so no stress if routines slipped): just restart cleanly on Monday without trying to make up missed sessions, and protect the two runs, Wednesday after work fuelled by the 4 PM banana and Saturday's long run followed by the chutney-omelette toastie within 90 minutes.",

  nutrition: {
    guidelines: [
      "Daily targets: 1,550-1,650 kcal · 105-110g protein · 28-35g fiber · 2.5L+ water.",
      "Aim for 25-35g protein per meal so you hit the daily target without one huge dinner.",
      "Pair a protein + a fiber source at every meal (beans, veg, whole grains, fruit) to hit the fiber target and stay full on a calorie deficit.",
      "Any swap works as long as it lands in the same calorie/protein/fiber ballpark — use the dashboard's Nutrition Tracker to check.",
      "Have a bottle of water on your desk and refill 2-3x through the workday — that alone gets you to 2.5L.",
      "Don't cut below this range to speed things up — between the strength training, the running, and everything else your body's doing, this deficit is already working. Going lower risks muscle loss, worse recovery, and undercuts the running.",
      "Extra hunger in the week before your period is normal, not a willpower problem — metabolism can run 100-300 kcal higher in the luteal phase. Give yourself an extra 150-200 kcal that week without guilt.",
      "When hunger hits between meals, check your last meal's protein first — under 35g there is the usual culprit. Otherwise reach for volume: cucumber, celery, broth, an extra egg (~70kcal, 6g protein), or sparkling water with lemon.",
    ],
    // A specific Monday-Sunday plan (not a rotating template) — every meal and snack, with
    // timing, macros, key nutrients, and a per-day tip, same format as a chat-written weekly
    // plan. The Friday Routine (or a manual chat) replaces this whole week each time, keeping
    // this same shape: 5 meals/day with `time`, plus a `tip` per day.
    week: [
      {
        dow: "mon", day: "Monday", emoji: "🫓", title: "Delhi Dhaba, Made Light",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Egg besan chilla", food: "35g besan whisked with 1 egg, water, turmeric, ajwain, chopped onion, tomato and coriander into a thin batter, cooked as 2 chillas in 1/2 tsp oil + 1 tbsp green chutney (from Sunday's batch) + 150g Greek yogurt on the side", kcal: 340, protein: 29, fiber: 5, nutrients: "Folate, Iron, B12, Calcium" },
          { meal: "Snack", time: "10 AM", short: "Orange + roasted chana", food: "1 orange + 20g roasted chana (bhuna chana) with a pinch of chaat masala", kcal: 140, protein: 5, fiber: 6, nutrients: "Vit C, Iron, Fibre" },
          { meal: "Lunch", time: "1 PM", short: "Dal tadka + rice", food: "1 cup toor dal (from Sunday's batch) finished with a tadka of 1/2 tsp ghee, cumin, garlic, dried red chilli and a pinch of hing + 1/2 cup brown rice (from Sunday's batch) + 100g Greek yogurt cucumber raita with roasted cumin + kachumber (cucumber, tomato, red onion, lemon)", kcal: 375, protein: 24, fiber: 10, nutrients: "Folate, Iron, Magnesium, Calcium" },
          { meal: "Snack", time: "4 PM", short: "Masala chaas + almonds", food: "1 glass masala chaas (150g low-fat curd, water, roasted cumin, mint, black salt) + carrot sticks + 10 almonds", kcal: 185, protein: 9, fiber: 3, nutrients: "Calcium, Probiotics, Vit A, Vit E" },
          { meal: "Dinner", time: "7 PM", short: "Hariyali chicken tikka", food: "115g chicken (from Sunday's batch) cut into tikka chunks, tossed in 2 tbsp green chutney (from Sunday's batch) and seared in 1 tsp oil until charred at the edges + 2 small rotis + gobhi matar (150g cauliflower + 1/4 cup peas, cumin, turmeric, 1/2 tsp oil) + lemony sliced onion", kcal: 535, protein: 47, fiber: 11, nutrients: "B12, Niacin, Vit C, Vit K" },
        ],
        tip: "North Indian dhaba flavours, done light: an egg in the chilla batter adds protein without changing the taste, and the chicken gets its 'hariyali' colour from Sunday's green chutney, not cream. Sear it in a really hot pan so the chutney chars a little. Move Tuesday's salmon to the fridge tonight if it's frozen.",
      },
      {
        dow: "tue", day: "Tuesday", emoji: "🍱", title: "Miso & Soba Day",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Miso eggs on toast", food: "2 eggs scrambled softly with 1/2 tsp white miso and chopped spring onion in 1/2 tsp sesame oil, on 1 slice whole grain toast with 1/4 avocado + a handful of cherry tomatoes", kcal: 325, protein: 18, fiber: 6, nutrients: "B12, Choline, Potassium, Vit C" },
          { meal: "Snack", time: "10 AM", short: "Apple + peanut butter", food: "1 apple + 1 tbsp natural peanut butter", kcal: 190, protein: 4, fiber: 5, nutrients: "Vit E, Potassium, Fibre" },
          { meal: "Lunch", time: "1 PM", short: "Chicken soba salad", food: "115g chicken (from Sunday's batch) shredded + 40g soba noodles, cooked and rinsed cold + 1/4 cup edamame + shredded cabbage, carrot and cucumber (~1.5 cups) + miso-ginger dressing (1 tsp miso, 1 tsp rice vinegar, 1 tsp sesame oil, grated ginger, splash of soy, warm water) + sesame seeds", kcal: 455, protein: 48, fiber: 7, nutrients: "B12, Niacin, Folate, Vit A" },
          { meal: "Snack", time: "4 PM", short: "Roasted sweet potato", food: "150g sweet potato roasted or microwaved 5-6 min with cinnamon + 10 almonds + a cup of green tea", kcal: 200, protein: 5, fiber: 6, nutrients: "Vit A, Potassium, Vit E" },
          { meal: "Dinner", time: "7 PM", short: "Miso-glazed salmon", food: "140g wild-caught salmon fillet brushed with 2 tsp white miso + 1 tsp honey + 1 tsp rice vinegar, baked at 200°C for 10-12 min (or grilled under the broiler for the last 2) + 1/2 cup brown rice (from Sunday's batch) + bok choy and mushrooms stir-fried in 1/2 tsp sesame oil with garlic + quick sunomono (thin cucumber in rice vinegar)", kcal: 400, protein: 37, fiber: 5, nutrients: "Omega-3, Vit D, Selenium, B12" },
        ],
        tip: "Japanese-inspired and quick. Rinse the soba under cold water right after cooking so it doesn't go gummy. The miso glaze burns fast, so watch the salmon for the last couple of minutes. Roast two sweet potatoes while the salmon's in and Wednesday's post-run side is half done.",
      },
      {
        dow: "wed", day: "Wednesday", emoji: "🏃‍♀️", title: "Mediterranean Run Day",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Berry yogurt oats", food: "1/2 cup rolled oats soaked overnight in 150g Greek yogurt + a splash of water, topped with 1/2 cup berries and cinnamon", kcal: 290, protein: 20, fiber: 6, nutrients: "Calcium, Magnesium, Vit C, Fibre" },
          { meal: "Snack", time: "10 AM", short: "Egg, orange + almonds", food: "1 boiled egg + 1 orange + 8 almonds", kcal: 190, protein: 9, fiber: 4, nutrients: "B12, Choline, Vit C, Vit E" },
          { meal: "Lunch", time: "1 PM", short: "Chicken shawarma wrap", food: "115g chicken (from Sunday's batch) warmed with cumin, paprika, cinnamon and lemon, wrapped in 1 large whole wheat tortilla with romaine, tomato, cucumber, red onion, 1/4 avocado and a sauce of 2 tbsp green chutney (from Sunday's batch) stirred into 2 tbsp Greek yogurt", kcal: 470, protein: 46, fiber: 9, nutrients: "B12, Niacin, Potassium, Vit C" },
          { meal: "Pre-Run", time: "4 PM", short: "Banana + peanut butter", food: "1 banana + 1 tbsp peanut butter, 60-90 min before you head out after work", kcal: 200, protein: 5, fiber: 4, nutrients: "Potassium, Magnesium — fast fuel" },
          { meal: "Post-Run", time: "7 PM", short: "Tofu & sweet potato tray", food: "150g baked tofu (from Sunday's batch) tossed with oregano, garlic and lemon zest and re-crisped on a tray with 250g sweet potato wedges, green beans and red onion (1 tsp olive oil total, 200°C, 20 min) + lemon-garlic yogurt sauce (3 tbsp Greek yogurt, lemon, garlic, cumin)", kcal: 530, protein: 31, fiber: 11, nutrients: "Calcium, Iron, Vit A, Potassium" },
        ],
        tip: "Run day sits higher on calories on purpose. The banana at 4 PM fuels the after-work run and the tofu tray is your recovery meal, so get it in within an hour of getting home. Pop the tray in before you shower and it's ready when you are. Move Thursday's dal, rice, tofu and tilapia to the fridge tonight.",
      },
      {
        dow: "thu", day: "Thursday", emoji: "🥥", title: "Tamil Tiffin Day",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Idli + sambar", food: "3 idlis steamed from store-bought idli/dosa batter + 1 bowl sambar (3/4 cup toor dal from Sunday's batch simmered with carrot, tomato, shallots or onion, a little tamarind and 1 tsp sambar powder, tempered with 1/2 tsp oil, mustard seeds and curry leaves)", kcal: 350, protein: 15, fiber: 10, nutrients: "Folate, Iron, Magnesium, Probiotics" },
          { meal: "Snack", time: "10 AM", short: "Protein neer mor + apple", food: "Neer mor made with 150g Greek yogurt thinned with cold water, grated ginger, curry leaves, a pinch of salt and green chilli + 1 apple", kcal: 195, protein: 16, fiber: 4, nutrients: "Calcium, Probiotics, Fibre" },
          { meal: "Lunch", time: "1 PM", short: "Lemon rice + tofu milagu", food: "1/2 cup brown rice (from Sunday's batch) turned into lemon rice (1/2 tsp oil, mustard seeds, curry leaves, turmeric, 1 tbsp peanuts, lemon) + 150g baked tofu (from Sunday's batch) tossed in crushed black pepper, curry leaves and garlic + beans poriyal (1 cup green beans, 1 tbsp grated coconut, mustard seeds, 1/2 tsp oil)", kcal: 455, protein: 29, fiber: 9, nutrients: "Calcium, Iron, Vit C, Magnesium" },
          { meal: "Snack", time: "4 PM", short: "Edamame sundal", food: "3/4 cup shelled edamame (from frozen) tossed in a mustard seed, curry leaf and dried chilli tempering (1/2 tsp oil) with a little grated coconut and lemon — sundal-style", kcal: 165, protein: 13, fiber: 6, nutrients: "Folate, Iron, Protein, Fibre" },
          { meal: "Dinner", time: "7 PM", short: "Chettinad tilapia + curd rice", food: "150g tilapia rubbed with crushed black pepper, fennel, Kashmiri chilli, turmeric and ginger-garlic, pan-seared in 1 tsp oil + a small curd rice (1/2 cup brown rice from Sunday's batch mixed with 80g low-fat curd, grated cucumber and a mustard-curry leaf tempering) + cabbage-carrot poriyal (1.5 cups, 1/2 tsp oil)", kcal: 420, protein: 39, fiber: 6, nutrients: "Selenium, B12, Probiotics, Vit C" },
        ],
        tip: "A proper Tamil tiffin day. Store-bought idli batter keeps this easy: grease the moulds and steam 10-12 min. Make the sambar Wednesday night if mornings are rushed, since it tastes better the next day anyway. Curd rice is cooling and kind to your gut after a spicy pepper fish. Move Friday's chicken, rice and tofu to the fridge tonight.",
      },
      {
        dow: "fri", day: "Friday", emoji: "🌶️", title: "Korean Comfort Friday",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Yogurt crunch bowl", food: "170g Greek yogurt + 1/4 cup rolled oats toasted 2 min in a dry pan + 1/2 cup berries + 1 tbsp pumpkin seeds + 1 tsp honey", kcal: 300, protein: 23, fiber: 5, nutrients: "Calcium, Zinc, Vit C, Probiotics" },
          { meal: "Snack", time: "10 AM", short: "Apple + almonds", food: "1 apple + 15 almonds", kcal: 200, protein: 4, fiber: 7, nutrients: "Vit E, Magnesium, Fibre" },
          { meal: "Lunch", time: "1 PM", short: "Chicken bibimbap", food: "115g chicken (from Sunday's batch, defrosted) sliced and warmed in a pan with garlic, 1 tsp soy, 1/2 tsp honey and gochugaru + 1/2 cup brown rice (from Sunday's batch) + namul: ~80g spinach wilted with sesame oil and garlic, julienned carrot and cucumber + sesame seeds", kcal: 405, protein: 43, fiber: 6, nutrients: "B12, Niacin, Iron, Vit A" },
          { meal: "Snack", time: "4 PM", short: "Goguma + egg", food: "Goguma-style: 150g roasted sweet potato with a pinch of salt + 1 boiled egg + a cup of green or barley tea", kcal: 200, protein: 9, fiber: 5, nutrients: "Vit A, B12, Potassium" },
          { meal: "Dinner", time: "7 PM", short: "Dubu-jorim + rice", food: "Dubu-jorim (Korean braised tofu): 150g extra-firm tofu (from Sunday's raw block, defrosted) sliced and pan-seared golden in 1 tsp oil, then braised 5 min in 1 tbsp soy + 1 tsp gochugaru + 1/2 tsp honey + garlic + spring onion + 1/4 cup water + 1/2 cup brown rice (from Sunday's batch) + zucchini and mushrooms stir-fried in 1/2 tsp oil + smashed cucumber salad", kcal: 450, protein: 27, fiber: 7, nutrients: "Calcium, Iron, Magnesium, Vit C" },
        ],
        tip: "Comfort food that's still light. Tofu that's been frozen and thawed turns spongy, so it soaks up the braising sauce even better than fresh. Press the water out between your palms before searing. Move Saturday's salmon, tofu and green chutney cubes to the fridge before bed.",
      },
      {
        dow: "sat", day: "Saturday", emoji: "💪", title: "Long Run Brunch Day",
        meals: [
          { meal: "Pre-Run", time: "7 AM", short: "Honey toast + banana", food: "1 slice whole grain toast + 1 tsp honey + 1/2 banana, 45-60 min before the long run, plus a glass of water", kcal: 150, protein: 4, fiber: 3, nutrients: "Quick carbs, Potassium — fast fuel" },
          { meal: "Post-Run", time: "9:30 AM", short: "Bombay chutney omelette toastie", food: "Masala omelette (2 eggs + 1 egg white, onion, tomato, green chilli, coriander, 1/2 tsp oil) in 2 slices whole grain toast spread with 2 tbsp green chutney (from Sunday's batch) + 150g Greek yogurt with 1/2 cup berries and 1 tsp honey", kcal: 535, protein: 39, fiber: 8, nutrients: "B12, Choline, Calcium, Vit C" },
          { meal: "Lunch", time: "1 PM", short: "Peanut-lime tofu soba", food: "100g baked tofu (from Sunday's batch, defrosted) + 40g soba, cooked and rinsed cold + 1/4 cup edamame + shredded cabbage, carrot, cucumber, romaine and coriander + peanut-lime dressing (1 tbsp peanut butter, lime juice, 1 tsp soy, chilli flakes, warm water)", kcal: 455, protein: 30, fiber: 10, nutrients: "Calcium, Folate, Vit E, Magnesium" },
          { meal: "Snack", time: "4 PM", short: "Pear + almonds", food: "1 pear + 10 almonds + a cup of green tea", kcal: 170, protein: 3, fiber: 7, nutrients: "Vit E, Magnesium, Fibre" },
          { meal: "Dinner", time: "7 PM", short: "Lemon-dill salmon tray", food: "140g wild-caught salmon (defrosted) roasted with lemon slices, garlic and dill (fresh or 1 tsp dried) + 150g baby potatoes, halved, and ~1.5 cups zucchini, capsicum, cauliflower and red onion on the same tray (1/2 tsp olive oil, 200°C, 25 min; fish goes in for the last 12) + 2 tbsp tzatziki (Greek yogurt, grated cucumber, garlic, mint)", kcal: 420, protein: 39, fiber: 6, nutrients: "Omega-3, Vit D, Potassium, Vit C" },
        ],
        tip: "The long run earns the biggest breakfast of the week: eat the chutney toastie and yogurt within 60-90 minutes of finishing so you get protein and carbs together. Dinner is one tray, start to finish, so you can relax tonight. Move Sunday's dal, rice, tofu and tilapia to the fridge before bed.",
      },
      {
        dow: "sun", day: "Sunday", emoji: "📦", title: "Mumbai-Style Sunday",
        meals: [
          { meal: "Breakfast", time: "9 AM", short: "Tofu bhurji dosa", food: "Tofu bhurji: 150g extra-firm tofu (from Sunday's raw block, defrosted) crumbled into onion, tomato, capsicum, turmeric and pav bhaji masala (or garam masala) cooked in 1 tsp oil, folded into 2 thin dosas made from the rest of Thursday's idli/dosa batter + 2 tbsp green chutney (from Sunday's batch)", kcal: 445, protein: 26, fiber: 6, nutrients: "Calcium, Iron, Vit C, Magnesium" },
          { meal: "Snack", time: "11 AM", short: "Fruit chaat + yogurt", food: "1 cup chopped apple, orange and pomegranate with chaat masala, black salt and lemon + 100g Greek yogurt on the side", kcal: 175, protein: 12, fiber: 5, nutrients: "Vit C, Calcium, Potassium" },
          { meal: "Lunch", time: "1:30 PM", short: "Dal palak + rice", food: "1 cup toor dal (from Sunday's batch, defrosted) simmered 5 min with 150g chopped spinach, then finished with a garlic-cumin tadka in 1/2 tsp ghee + 1/2 cup brown rice (from Sunday's batch) + kachumber + 100g low-fat curd", kcal: 405, protein: 21, fiber: 14, nutrients: "Iron, Folate, Vit K, Calcium" },
          { meal: "Snack", time: "4 PM", short: "Chaas + boiled egg", food: "1 glass masala chaas (150g low-fat curd, water, roasted cumin, mint, black salt) + 1 boiled egg + cucumber slices — have it while next week's prep is on the hob", kcal: 170, protein: 11, fiber: 1, nutrients: "Calcium, B12, Probiotics" },
          { meal: "Dinner", time: "7 PM", short: "Baked Amritsari tilapia", food: "150g tilapia (defrosted) coated in a thin paste of 10g besan, ajwain, Kashmiri chilli, ginger-garlic and lemon, baked or air-fried at 210°C for 12 min with 1 tsp oil (Amritsari flavour, no deep-frying) + 1 cup mixed veg sabzi (green beans, carrot, peas, cumin, 1/2 tsp oil) + 1 small roti + 2 tbsp green chutney (from Sunday's batch)", kcal: 415, protein: 37, fiber: 9, nutrients: "Selenium, B12, Vit A, Folate" },
        ],
        tip: "A relaxed Mumbai-flavoured Sunday. Bhurji folded into a dosa is a homemade masala dosa with far more protein than the potato version. The Amritsari coating gets crisp in a hot oven or air fryer, so you don't miss the deep-frying at all. Do next week's prep this afternoon.",
      },
    ],
    // 2-3x/week, optional — comes out of the day's remaining calories like any other snack.
    desserts: [
      { name: "Greek yogurt dark chocolate bark", food: "Greek yogurt mixed with a little honey, spread thin, topped with 70%+ dark chocolate chips & chopped walnuts, frozen 1hr", kcal: 140, protein: 10, fiber: 1 },
      { name: "Baked cinnamon apple + yogurt", food: "Baked apple with cinnamon, topped with a spoon of Greek yogurt and a few walnuts", kcal: 150, protein: 6, fiber: 4 },
      { name: "Protein mug cake", food: "1-min microwave mug cake: protein powder, unsweetened cocoa powder, mashed banana, egg white", kcal: 170, protein: 18, fiber: 3 },
    ],
  },

  grocery: {
    note: "Everything for this week's plan above. Smaller quantities since you're cooking just for yourself — scale up if you want extra to freeze.",
    categories: [
      {
        name: "Proteins",
        items: [
          "Chicken breast 650g raw (cooks down to ~480g: Mon dinner 115g + Tue lunch 115g + Wed lunch 115g + Fri lunch 115g)",
          "Extra-firm tofu, 2 blocks of ~400g (Block 1 baked: Wed post-run 150g + Thu lunch 150g + Sat lunch 100g. Block 2 kept raw: Fri dinner 150g + Sun breakfast 150g, ~100g spare)",
          "Wild-caught salmon 2 fillets, ~140g each, fresh or frozen from a reputable counter (Tue dinner + Sat dinner)",
          "Tilapia 2 fillets, ~150g each, fresh or frozen (Thu dinner + Sun dinner)",
          "Eggs, 1 dozen (9 needed: Mon breakfast 1, Tue breakfast 2, Wed snack 1, Fri snack 1, Sat post-run 2 + 1 white, Sun snack 1, plus 3 spare)",
          "Greek yogurt ~1.1kg (a 1kg tub + one single cup: Mon 250g, Wed 225g, Thu 150g, Fri 170g, Sat 180g, Sun 100g)",
          "Low-fat plain curd (Indian-style) ~600g, or a 2lb tub with some spare (chicken marinade 120g, Mon chaas 150g, Thu curd rice 80g, Sun lunch 100g, Sun chaas 150g)",
        ],
      },
      {
        name: "Legumes & Cans",
        items: [
          "Toor dal (split pigeon peas) 150g for the Sunday batch, ~3.25 cups cooked (Mon lunch 1 cup + Thu sambar 3/4 cup + Sun lunch 1 cup = 2.75 cups, ~1/2 cup spare)",
          "Edamame, frozen shelled, 1 bag ~340g (Tue lunch 1/4 cup + Thu sundal 3/4 cup + Sat lunch 1/4 cup)",
          "Roasted chana (bhuna chana), small pack (Mon snack, 20g)",
          "Besan (gram flour): use last week's pack, or buy a small one (Mon chillas 35g + Sun tilapia coating 10g)",
          "White miso paste: use up last week's tub (Tue eggs 1/2 tsp + dressing 1 tsp + salmon glaze 2 tsp)",
          "Tamarind paste, small jar (Thu sambar, 1/2 tsp)",
        ],
      },
      {
        name: "Grains & Wraps",
        items: [
          "Brown basmati rice 230g (1.25 cups dry for the Sunday batch, ~3.75 cups cooked: 7 portions of 1/2 cup for Mon lunch, Tue dinner, Thu lunch + dinner, Fri lunch + dinner, Sun lunch)",
          "Idli/dosa batter, 1 small tub ~500g from an Indian grocer — buy it Wednesday so it's fresh through Sunday (Thu 3 idlis + Sun 2 dosas)",
          "Soba noodles 80g: use last week's pack if there's enough (Tue lunch 40g + Sat lunch 40g)",
          "Rolled oats, small pack (Wed 1/2 cup + Fri 1/4 cup)",
          "Whole wheat tortillas, large, 1 pack (Wed wrap; freeze the rest)",
          "Whole wheat flour (atta) or store-bought rotis (3 small: Mon dinner 2 + Sun dinner 1)",
          "Whole grain bread, small loaf (4 slices: Tue breakfast 1, Sat pre-run 1, Sat post-run 2; freeze the rest)",
        ],
      },
      {
        name: "Vegetables",
        items: [
          "Spinach 250g (Fri namul ~80g + Sun dal palak 150g)",
          "Sweet potatoes, 3 medium ~550g (Tue snack 150g + Wed post-run 250g + Fri snack 150g)",
          "Cauliflower, 1 small head (Mon gobhi matar 150g + Sat tray ~100g)",
          "Green beans 300g (Wed tray ~100g + Thu poriyal 1 cup + Sun sabzi ~1/2 cup)",
          "Cabbage, 1 small, green or red (Tue soba salad + Thu poriyal + Sat soba salad)",
          "Bok choy (2 small heads: Tue dinner)",
          "Mushrooms 150g (Tue dinner ~75g + Fri dinner ~75g)",
          "Zucchini (2 small: Fri dinner + Sat tray)",
          "Capsicum (2: Sat tray + Sun bhurji)",
          "Baby potatoes 150g (Sat dinner)",
          "Frozen peas, small bag (Mon gobhi matar 1/4 cup + Sun sabzi 1/4 cup)",
          "Carrots (6: Mon snack sticks, Tue salad, Thu sambar + poriyal, Fri namul, Sat salad, Sun sabzi)",
          "Cucumbers (6 small or 3 English: Mon raita + kachumber, Tue salad + sunomono, Wed wrap, Thu curd rice, Fri namul + smashed salad, Sat salad + tzatziki, Sun kachumber + snack)",
          "Tomatoes (7: Mon chilla + kachumber, Wed wrap, Thu sambar, Sat omelette, Sun bhurji + kachumber)",
          "Cherry tomatoes, 1 small punnet (Tue breakfast)",
          "Romaine, 1 head or 2 hearts (Wed wrap + Sat salad)",
          "Brown onions (4: Mon chilla + gobhi, Thu sambar, Sat omelette, Sun bhurji + sabzi) + a few shallots for the sambar if you like",
          "Red onions (3: Mon kachumber + dinner, Wed wrap + tray, Sat tray, Sun kachumber)",
          "Spring onion (1 bunch: Tue eggs, Fri tofu)",
          "Garlic (2 bulbs)",
          "Fresh ginger (1 large piece)",
          "Green chillies (6: chutney 2 + cooking)",
          "Curry leaves (3 sprigs: Thu sambar, neer mor, lemon rice, poriyal, curd rice, sundal)",
          "Fresh coriander (2 big bunches: 1 for the chutney + 1 for cooking)",
          "Fresh mint (2 bunches: 1 for the chutney + chaas, tzatziki)",
          "Fresh dill, small bunch (Sat salmon; or use 1 tsp dried)",
          "Grated coconut, use last week's pack (Thu poriyal 1 tbsp + sundal 1 tsp)",
          "Avocado (1: Tue breakfast + Wed wrap, a quarter each; the rest is a bonus toast topping)",
        ],
      },
      {
        name: "Fruits",
        items: [
          "Berries 250g, fresh or frozen (3 x 1/2 cup: Wed, Fri, Sat)",
          "Bananas (2: Wed pre-run 1 + Sat pre-run 1/2, 1/2 spare)",
          "Apples (4: Tue, Thu, Fri, Sun chaat)",
          "Oranges (3: Mon, Wed, Sun chaat)",
          "Pear (1: Sat snack)",
          "Pomegranate, 1 small, or a cup of arils (Sun chaat)",
          "Lemons (5) + limes (1)",
        ],
      },
      {
        name: "Fats & Extras",
        items: [
          "Cooking oil (light olive or sunflower) + extra virgin olive oil",
          "Sesame oil",
          "Ghee (Mon + Sun dal tadka, 1/2 tsp each)",
          "Peanut butter, natural (Tue snack, Wed pre-run, Sat dressing: 1 tbsp each)",
          "Roasted peanuts, small handful (chutney 1 tbsp + Thu lemon rice 1 tbsp)",
          "Almonds 60g (Mon 10, Tue 10, Wed 8, Fri 15, Sat 10)",
          "Pumpkin seeds (Fri bowl, 1 tbsp)",
          "Honey",
          "Low-sodium soy sauce",
          "Rice vinegar (Tue dressing, glaze and sunomono)",
          "Sesame seeds (garnish)",
        ],
      },
      {
        name: "Spices — check cupboard first",
        items: [
          "Cumin seeds + ground cumin",
          "Coriander powder",
          "Turmeric",
          "Kashmiri red chilli powder",
          "Garam masala or pav bhaji masala (Sun bhurji)",
          "Sambar powder (Thu sambar)",
          "Chaat masala + black salt",
          "Ajwain + hing (asafoetida)",
          "Mustard seeds",
          "Dried red chillies",
          "Black peppercorns + fennel seeds (Thu Chettinad tilapia)",
          "Paprika + dried oregano",
          "Gochugaru (Korean red chilli flakes)",
          "Cinnamon",
        ],
      },
      {
        name: "Drinks",
        items: [
          "Green tea",
          "Barley tea (optional, for Friday's Korean snack)",
          "Sparkling water (for when you want something fizzy)",
        ],
      },
    ],
  },

  hairHealth: {
    note: "Daily check-in, not a strict quota — most days is what matters, not every single day.",
    bloodTestNote: "Book your blood test this week if you haven't yet — ask for: ferritin, full blood count, TSH/T3/T4 thyroid, vitamin D, B12. This is the most important thing on this list.",
    items: [
      { key: "eggs", label: "Eggs", why: "Biotin + B12 + zinc = hair growth" },
      { key: "spinachLemon", label: "Spinach + lemon together", why: "Iron absorption x3 with vitamin C" },
      { key: "pumpkinSeeds", label: "Pumpkin seeds", why: "Zinc + omega-3 — stops bulb shedding" },
      { key: "walnutsChia", label: "Walnuts or chia seeds", why: "Omega-3 for scalp health" },
      { key: "ironVitC", label: "Iron-rich meal + vitamin C together", why: "Treats temple thinning directly" },
      { key: "water", label: "2.5L water", why: "Follicle hydration" },
    ],
  },

  // Her existing regimen - this app tracks adherence to it, it does not decide dosing.
  // Iron is every-other-day by design; the dashboard marks which days are "iron days" for her automatically.
  supplements: {
    note: "Tracking what you're already taking - not medical advice. Check with your doctor before changing dosing, especially iron.",
    items: [
      { key: "multivitamin", label: "Sports Research Multivitamin", time: "Morning", frequency: "daily" },
      { key: "iron", label: "Vitron-C Iron", time: "Morning", frequency: "alternate" },
      { key: "omega3", label: "Omega-3 Fish Oil", time: "Dinner", frequency: "daily" },
      { key: "magnesium", label: "Magnesium Glycinate", time: "Bedtime", frequency: "daily" },
    ],
  },

  mealPrep: {
    note: "Sunday, ~75 minutes total. Five bases this week: chicken, tofu, toor dal, brown rice and a big jar of green chutney. Start the dal, rice and the tofu press together, then the chicken and tofu share the oven while you blend the chutney and chop.",
    multitask: "Toor dal (step 1, pressure cooker) and brown rice (step 2, hob) start at minute 0, while both tofu blocks press under a heavy pan (step 4) and the chicken marinates (step 3). At ~15 min the chicken and the baked-tofu cubes go into the oven together on two trays. While everything cooks, blend the green chutney (step 5), portion the raw tofu and fish (step 6) and chop (step 7), then pack and label everything with its move-to-fridge day (step 8).",
    steps: [
      { num: 1, task: "Toor Dal", how: "Rinse 150g toor dal and pressure-cook with 600ml water, 1/2 tsp turmeric and 1/2 tsp oil for 4-5 whistles (or simmer ~40 min) until completely soft. Whisk smooth, salt lightly and keep plain, since each dish adds its own tempering. Makes ~3.25 cups. Portions: Mon lunch 1 cup (fridge); Thu sambar 3/4 cup + Sun lunch 1 cup FROZEN (move Wed night and Sat night). ~1/2 cup spare. Covers Mon lunch (dal tadka) + Thu breakfast (sambar) + Sun lunch (dal palak).", timing: "0-30 min" },
      { num: 2, task: "Brown Basmati Rice", how: "Rinse and cook 1.25 cups (230g) brown basmati in 3 cups water, ~35 min, for ~3.75 cups cooked. Spread on a tray to cool within an hour, then portion into 7 containers of 1/2 cup: Mon lunch and Tue dinner in the fridge; Thu lunch, Thu dinner, Fri lunch, Fri dinner and Sun lunch FROZEN, each moved to the fridge the night before. Covers Mon lunch + Tue dinner + Thu lunch (lemon rice) + Thu dinner (curd rice) + Fri lunch + Fri dinner + Sun lunch.", timing: "0-35 min" },
      { num: 3, task: "Neutral Ginger-Garlic Chicken", how: "Cut 650g chicken breast into 4 even pieces and marinate in 1/2 cup low-fat curd + 1 tbsp ginger-garlic paste + juice of 1/2 lemon + 1/2 tsp turmeric + 1/2 tsp black pepper + 1 tsp oil + salt for 15 min or more. Keep it neutral so each day can re-season it: hariyali tikka, miso soba salad, shawarma, bibimbap. Bake at 200°C for 22-25 min until 74°C inside, rest 5 min, then split into 4 portions of ~115g cooked. Mon dinner, Tue lunch and Wed lunch in the fridge (eat within 4 days); Fri lunch FROZEN, moved to the fridge Thursday night. Covers Mon dinner + Tue lunch + Wed lunch + Fri lunch.", timing: "0-40 min" },
      { num: 4, task: "Tofu: Press Both, Bake One", how: "Wrap both 400g blocks of extra-firm tofu in a clean towel and press under a heavy pan for 15 min. Block 1: cut into 2cm cubes, toss with 1 tsp oil, 1 tsp cornflour (optional) and a pinch of salt, and bake at 200°C for 25-30 min, flipping halfway, until golden and firm. Keep it plain. Wed post-run 150g + Thu lunch 150g go in the fridge; Sat lunch 100g FROZEN (move Fri night). Block 2 stays raw: cut into 150g (Fri dinner), 150g (Sun breakfast) and ~100g spare pieces and FREEZE all three (move Thu night and Sat night). Freezing makes it chewier and better at soaking up sauce. Covers Wed post-run + Thu lunch + Sat lunch (baked) and Fri dinner + Sun breakfast (raw).", timing: "0-45 min" },
      { num: 5, task: "Green Chutney (Hari Chutney)", how: "Blend 1 big bunch coriander (stems too) + 1 bunch mint leaves + 2 green chillies + 1-inch ginger + 2 garlic cloves + 1 tbsp roasted peanuts + juice of 1 lemon + 1/2 tsp cumin + salt with 3-4 tbsp cold water until smooth. Makes ~1 cup (16 tbsp); you need 11. Keep half in a jar in the fridge (Mon breakfast 1 tbsp, Mon dinner 2 tbsp, Wed wrap 2 tbsp) and freeze the rest in an ice-cube tray (Sat toastie 2 tbsp, Sun dosa 2 tbsp, Sun tilapia 2 tbsp), moved to the fridge Friday night. A squeeze of lemon on top keeps the colour bright. Covers Mon breakfast + Mon dinner + Wed lunch + Sat post-run + Sun breakfast + Sun dinner.", timing: "5 min" },
      { num: 6, task: "Portion the Fish", how: "Freeze the 2 salmon fillets and 2 tilapia fillets as single portions (unless the Tuesday salmon is bought fresh and cooked within 2 days), then thaw each in the fridge the night before: salmon Mon night (Tue dinner), tilapia Wed night (Thu dinner), salmon Fri night (Sat dinner), tilapia Sat night (Sun dinner). Fish is best cooked fresh on the day, not pre-cooked.", timing: "5 min" },
      { num: 7, task: "Chop & Wash", how: "Make a small jar of ginger-garlic paste, slice 2 onions, cut the cauliflower into florets, trim the green beans, shred 1/4 of the cabbage for Tuesday's salad, and wash and dry the romaine. Store each in a small container so weeknight cooking is mostly assembly.", timing: "10 min" },
      { num: 8, task: "Pack + Label", how: "Pack almond bags (10, 10, 8, 15, 10). Chicken, dal, rice, baked tofu and chutney go into labeled containers on one fridge shelf. Write the move-to-fridge day on every frozen container: dal Wed + Sat, rice the night before each use (from Wed), chicken Thu, baked tofu Fri, raw tofu Thu + Sat, chutney cubes Fri, fish Mon/Wed/Fri/Sat. Remember to pick up the idli/dosa batter on Wednesday.", timing: "10 min" },
    ],
    newIngredients: [
      { name: "Idli/dosa batter (store-bought)", desc: "Ready-fermented rice and urad dal batter sold in tubs at Indian grocers. Steam it in idli moulds for 10-12 min, or spread it thin on a hot tawa for a dosa. One small tub covers Thursday's idlis and Sunday's dosas. It keeps fermenting in the fridge, so buy it midweek and use it within 4-5 days." },
      { name: "Extra-firm tofu (and why you press and freeze it)", desc: "Pressing squeezes out water so tofu bakes crisp instead of steaming. Freezing raw tofu and thawing it turns it slightly spongy and chewy, which is perfect for soaking up Friday's Korean braise and for crumbling into Sunday's bhurji." },
      { name: "Sambar powder + tamarind paste", desc: "Sambar powder is a roasted South Indian spice blend (coriander, chillies, dals, fenugreek) that does all the work in a sambar. Tamarind paste adds the sour note. Half a teaspoon is plenty, and both keep for months." },
      { name: "Dubu-jorim", desc: "A classic Korean home-style side: tofu slices seared golden, then braised in a quick soy, gochugaru and garlic sauce until it's sticky. It takes 10 minutes and is great with plain rice." },
    ],
  },

  // General phase guide, not a diagnosis - actual timing varies person to person.
  cyclePhases: {
    note: "A rough guide based on a typical cycle — everyone's is a little different, so treat this as a starting point to notice patterns against, not a rule to force yourself into.",
    phases: {
      menstrual: {
        label: "Menstrual",
        nutrition: "Iron losses are highest right now — lean into iron-rich meals + vitamin C together (same combo as your hair-health checklist). Extra hunger or lower energy is normal, not a setback.",
        workout: "Lower intensity is completely fine — walk, stretch, easy movement. If you feel strong, don't force rest either; follow your actual energy.",
      },
      follicular: {
        label: "Follicular",
        nutrition: "Energy and insulin sensitivity tend to run higher here — a good window to fuel properly around your harder training.",
        workout: "Often the best window to push — heavier lifts, faster paces. Good stretch to schedule your harder sessions if you have flexibility.",
      },
      ovulatory: {
        label: "Ovulatory",
        nutrition: "Similar to follicular — appetite and energy are usually steady.",
        workout: "Peak strength/power window for a lot of people — a good day for a harder effort if one's on the calendar.",
      },
      luteal: {
        label: "Luteal",
        nutrition: "Metabolic rate can run 100-300 kcal higher here — this is the extra-hunger week. Give yourself the extra 150-200 kcal instead of fighting it.",
        workout: "Dial back if you need to — more core/mobility, an easier run instead of a hard one. Permission to swap a heavy day for a walk.",
      },
    },
  },
};
