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
  weeklyFocus: "No check-in reply this week, so a gentle start to December: with darker, colder evenings, if Wednesday's after-work run feels impossible, move it to a lunchtime run rather than skipping it, and keep Saturday's long run easy and conversational, with the yogurt-oat pancakes within an hour after.",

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
        dow: "mon", day: "Monday", emoji: "🫓", title: "Amritsar Kitchen, Lightened",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Masala omelette + roti", food: "2-egg masala omelette with chopped onion, tomato, green chilli, coriander and a handful of spinach, cooked in 1/2 tsp oil + 1 small whole wheat roti + 100g Greek yogurt on the side", kcal: 320, protein: 25, fiber: 4, nutrients: "B12, Choline, Folate, Calcium" },
          { meal: "Snack", time: "10 AM", short: "Papaya + roasted chana", food: "1 cup papaya cubes with a squeeze of lime + 20g roasted chana (bhuna chana) with a pinch of chaat masala", kcal: 135, protein: 5, fiber: 5, nutrients: "Vit C, Vit A, Iron, Fibre" },
          { meal: "Lunch", time: "1 PM", short: "Chana masala + roti", food: "3/4 cup chickpeas (from Sunday's batch) simmered 8 min in 1/2 cup bhuna masala (from Sunday's batch) with a pinch of amchur, crushed kasuri methi and a splash of water + 1 small roti + 120g Greek yogurt raita (grated cucumber, roasted cumin, mint)", kcal: 455, protein: 28, fiber: 15, nutrients: "Folate, Iron, Manganese, Calcium" },
          { meal: "Snack", time: "4 PM", short: "Masala makhana + chaas", food: "25g makhana (fox nuts) dry-roasted 5 min, then tossed with 1/2 tsp ghee, chaat masala and black pepper + 1 glass masala chaas (150g low-fat curd, water, roasted cumin, mint, black salt) + cucumber sticks", kcal: 195, protein: 9, fiber: 3, nutrients: "Calcium, Magnesium, Probiotics, Potassium" },
          { meal: "Dinner", time: "7 PM", short: "Tandoori chicken tikka", food: "115g chicken (from Sunday's batch) cut into tikka chunks, rubbed with 1/2 tsp tandoori masala or Kashmiri chilli + garam masala and a squeeze of lemon, seared hard in a hot pan + 'tawa sabzi' (100g cauliflower florets, 1/2 capsicum, 1/2 onion, cumin, 1 tsp oil) + 1 small roti brushed with 1/2 tsp ghee + kachumber + 50g low-fat curd mint dip", kcal: 450, protein: 46, fiber: 10, nutrients: "B6, Niacin, Vit C, Selenium" },
        ],
        tip: "Punjabi dhaba flavours without the cream or the butter: the chana gets its depth from Sunday's bhuna masala plus a pinch of amchur and kasuri methi, which is what makes it taste like the real thing. Sear the chicken in a really hot dry pan so the spices char. Move Tuesday's salmon to the fridge tonight.",
      },
      {
        dow: "tue", day: "Tuesday", emoji: "🌶️", title: "Seoul Kitchen Tuesday",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Gyeran-mari + toast", food: "Gyeran-mari (Korean rolled omelette): 2 eggs + 1 egg white whisked with finely chopped spring onion and grated carrot, cooked thin in 1/2 tsp oil and rolled up, sliced + 1 slice whole grain toast + 1 kiwi", kcal: 310, protein: 23, fiber: 5, nutrients: "B12, Choline, Vit A, Vit C" },
          { meal: "Snack", time: "10 AM", short: "Berry chia yogurt", food: "150g Greek yogurt + 1/2 cup berries + 1 tbsp chia seeds stirred in (let it sit 5 min)", kcal: 190, protein: 17, fiber: 7, nutrients: "Calcium, Omega-3 (ALA), Vit C, Fibre" },
          { meal: "Lunch", time: "1 PM", short: "Gochugaru chicken lettuce cups", food: "115g chicken (from Sunday's batch) shredded and tossed in a warm pan with 1 tsp gochugaru, 1 tsp soy, 1/2 tsp honey, garlic and a splash of rice vinegar, spooned into romaine or butter-lettuce cups with 1/2 cup brown rice (from Sunday's batch) + quick oi-muchim cucumber salad (cucumber, shredded carrot, 1/2 cup shredded cabbage, gochugaru, rice vinegar, 1 tsp sesame seeds)", kcal: 415, protein: 41, fiber: 6, nutrients: "B6, Niacin, Vit K, Vit A" },
          { meal: "Snack", time: "4 PM", short: "Apple + peanut butter", food: "1 apple + 1 tbsp natural peanut butter + a cup of green tea", kcal: 190, protein: 4, fiber: 5, nutrients: "Vit E, Potassium, Fibre" },
          { meal: "Dinner", time: "7 PM", short: "Gochugaru-honey salmon", food: "140g wild-caught salmon brushed with 1/2 tsp gochugaru, 1 tsp honey, 1 tsp soy and grated ginger, baked at 200°C for 10-12 min + sigeumchi-namul (150g spinach blanched 30 sec, squeezed, dressed with 1/2 tsp sesame oil, garlic and sesame seeds) + 75g mushrooms sautéed with garlic + 1/2 cup brown rice (from Sunday's batch)", kcal: 450, protein: 40, fiber: 6, nutrients: "Omega-3, Vit D, Iron, Folate, Vit K" },
        ],
        tip: "Korean home-cooking day. The gochugaru gives warmth without fire, so start with 1/2 tsp if you're unsure. Squeeze the blanched spinach really hard before dressing it, or the namul turns watery. Add a squeeze of lime over the spinach: the vitamin C helps you absorb its iron.",
      },
      {
        dow: "wed", day: "Wednesday", emoji: "🏃‍♀️", title: "Mediterranean Run Day",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Masala shakshuka", food: "1/2 cup bhuna masala (from Sunday's batch) warmed in a small pan with a pinch of smoked paprika and cumin and a handful of spinach, 2 eggs cracked in, lid on 5-6 min until just set + 50g Greek yogurt dolloped on top + 1 slice whole grain toast for dipping", kcal: 350, protein: 23, fiber: 6, nutrients: "Lycopene, B12, Choline, Vit C" },
          { meal: "Snack", time: "10 AM", short: "Orange + almonds", food: "1 orange + 10 almonds", kcal: 140, protein: 4, fiber: 4, nutrients: "Vit C, Vit E, Magnesium" },
          { meal: "Lunch", time: "1 PM", short: "Chicken & chickpea fattoush", food: "115g chicken (from Sunday's batch) warmed with cumin, paprika and lemon + 1/2 cup chickpeas (from Sunday's batch) + chopped romaine, cucumber, tomato, red onion, mint and coriander + lemon-olive oil dressing (1 tsp oil, lemon, dried oregano) + 1 small whole wheat pita, toasted and torn over the top", kcal: 485, protein: 48, fiber: 11, nutrients: "Folate, Iron, Vit C, B6, Vit K" },
          { meal: "Pre-Run", time: "4 PM", short: "Banana + peanut butter", food: "1 banana + 1 tbsp peanut butter, 60-90 min before you head out after work", kcal: 200, protein: 5, fiber: 4, nutrients: "Potassium, Magnesium, Quick carbs" },
          { meal: "Post-Run", time: "7 PM", short: "Paneer souvlaki plate", food: "80g light paneer cubes marinated 10 min in 2 tbsp Greek yogurt, lemon, garlic and oregano, threaded or pan-grilled with 1 capsicum and 1/2 red onion in 1 tsp oil + 3/4 cup brown rice (from Sunday's batch) + tzatziki (100g Greek yogurt, grated cucumber, mint, garlic)", kcal: 500, protein: 33, fiber: 7, nutrients: "Calcium, Phosphorus, Vit C, B12" },
        ],
        tip: "Run day sits a little higher on calories on purpose. The banana at 4 PM fuels the after-work run; the paneer plate is the recovery meal, so aim to eat within an hour of getting home. Grate the cucumber for the tzatziki before you head out and it's a 10-minute dinner. Move Thursday's moong dal, rice and chicken portions from the freezer to the fridge tonight.",
      },
      {
        dow: "thu", day: "Thursday", emoji: "🍃", title: "Udupi Banana-Leaf Day",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Ven pongal + curd", food: "Quick ven pongal: 1/2 cup brown rice + 1/2 cup moong dal (both from Sunday's batch) mashed together with a splash of hot water, finished with a tempering of 1 tsp ghee, crushed black pepper, cumin, grated ginger, curry leaves and 3 cashews + 150g Greek yogurt as thayir on the side", kcal: 375, protein: 26, fiber: 6, nutrients: "Folate, Magnesium, Calcium, B vitamins" },
          { meal: "Snack", time: "10 AM", short: "Neer mor + guava", food: "Neer mor: 150g Greek yogurt thinned with cold water, grated ginger, curry leaves, green chilli and a pinch of salt + 1 guava (or an apple)", kcal: 160, protein: 17, fiber: 5, nutrients: "Vit C, Calcium, Probiotics" },
          { meal: "Lunch", time: "1 PM", short: "Chicken pepper sukka + palya", food: "115g chicken (from Sunday's batch, defrosted) tossed in a pan with sliced onion, curry leaves, crushed black pepper, coriander powder, 1 tbsp grated coconut and 1 tsp oil until dry and fragrant + beans palya (100g green beans, mustard seeds, 1/2 tsp oil, a pinch of coconut) + 1/2 cup brown rice (from Sunday's batch)", kcal: 445, protein: 41, fiber: 7, nutrients: "Niacin, B6, Vit K, Manganese" },
          { meal: "Snack", time: "4 PM", short: "Chana sundal + coffee", food: "1/3 cup chickpeas (from Sunday's batch) tossed in a mustard-seed, curry-leaf and dried-chilli tempering (1/2 tsp oil) with 1 tsp grated coconut and lemon + a small filter coffee with low-fat milk", kcal: 155, protein: 7, fiber: 5, nutrients: "Folate, Iron, Fibre" },
          { meal: "Dinner", time: "7 PM", short: "Palak moong dal + chapati", food: "1 cup moong dal (from Sunday's batch, defrosted) simmered 5 min with 80g chopped spinach and a tomato, finished with a 1/2 tsp ghee, mustard, garlic and hing tadka + 1 small chapati + 1 boiled egg + kosambari-style salad (grated carrot, cucumber, lemon, coriander)", kcal: 430, protein: 26, fiber: 13, nutrients: "Iron, Folate, Vit C, B12" },
        ],
        tip: "A Karnataka-style day of 'tiffin and oota'. Pongal is normally heavy on ghee and white rice; using brown rice and Sunday's moong dal makes it a 5-minute, higher-protein version that tastes just as cosy. Spinach + lemon at dinner helps your body absorb the iron, so don't skip the squeeze. Move Friday's chickpeas, rice and salmon from the freezer to the fridge tonight.",
      },
      {
        dow: "fri", day: "Friday", emoji: "🍱", title: "Tokyo-Style Friday",
        meals: [
          { meal: "Breakfast", time: "7 AM", short: "Kiwi yogurt crunch bowl", food: "200g Greek yogurt + 1/4 cup rolled oats toasted 2 min in a dry pan + 1 kiwi, sliced + 1 tbsp pumpkin seeds + 1 tsp chia + 1 tsp honey", kcal: 325, protein: 27, fiber: 6, nutrients: "Calcium, Zinc, Vit C, Magnesium" },
          { meal: "Snack", time: "10 AM", short: "Pear + almonds", food: "1 pear + 10 almonds + a cup of green tea", kcal: 170, protein: 3, fiber: 7, nutrients: "Vit E, Magnesium, Fibre" },
          { meal: "Lunch", time: "1 PM", short: "Miso chickpea soba salad", food: "1/2 cup chickpeas (from Sunday's batch) + 40g soba, cooked and rinsed cold + shredded cabbage, carrot and cucumber (~1.5 cups) + miso-sesame dressing (1 tsp white miso, 1 tsp sesame oil, 1 tsp rice vinegar, grated ginger, warm water) + 1 jammy boiled egg + sesame seeds", kcal: 455, protein: 22, fiber: 10, nutrients: "Folate, Manganese, Vit A, Choline" },
          { meal: "Snack", time: "4 PM", short: "Sweet potato + miso dip", food: "150g sweet potato roasted or microwaved 5-6 min + dip of 120g Greek yogurt stirred with 1/2 tsp white miso and a squeeze of lime", kcal: 210, protein: 14, fiber: 5, nutrients: "Vit A, Potassium, Calcium" },
          { meal: "Dinner", time: "7 PM", short: "Ginger salmon en papillote", food: "140g wild-caught salmon on a bed of bok choy and 75g mushrooms, topped with julienned ginger, spring onion, 1 tsp soy and 1 tsp sesame oil, folded in baking paper and baked at 200°C for 14 min + 1/2 cup brown rice (from Sunday's batch) + sunomono (thin cucumber in rice vinegar with sesame)", kcal: 470, protein: 39, fiber: 6, nutrients: "Omega-3, Vit D, Selenium, Vit K" },
        ],
        tip: "Japanese-inspired and low-effort. The salmon steams in its own parcel, so there's nothing to watch and nothing to wash. Open it at the table so you get the ginger-sesame steam. Move Saturday's chicken and chickpeas from the freezer to the fridge tonight so tomorrow is easy.",
      },
      {
        dow: "sat", day: "Saturday", emoji: "💪", title: "Long Run Brunch Day",
        meals: [
          { meal: "Pre-Run", time: "7 AM", short: "Honey toast + banana", food: "1 slice whole grain toast + 1 tsp honey + 1/2 banana, 45-60 min before the long run, plus a glass of water", kcal: 160, protein: 4, fiber: 3, nutrients: "Quick carbs, Potassium" },
          { meal: "Post-Run", time: "9:30 AM", short: "Yogurt oat pancakes", food: "Blend 1/3 cup rolled oats + 1 egg + 100g Greek yogurt + the other 1/2 banana into a batter, cook as 3 small pancakes in 1/2 tsp oil, then top with 100g more Greek yogurt, 1/2 cup berries and 1 tsp honey", kcal: 420, protein: 31, fiber: 6, nutrients: "Calcium, Magnesium, B12, Vit C" },
          { meal: "Lunch", time: "1 PM", short: "Chickpea Greek salad", food: "1/2 cup chickpeas (from Sunday's batch) + 1 boiled egg + romaine, cucumber, tomato and red onion + 1/4 avocado + lemon-oregano dressing (1 tsp olive oil) + 1 small whole wheat pita", kcal: 425, protein: 19, fiber: 13, nutrients: "Folate, Potassium, Vit K, Healthy fats" },
          { meal: "Snack", time: "4 PM", short: "Orange, chana + almonds", food: "1 orange + 20g roasted chana + 10 almonds", kcal: 210, protein: 8, fiber: 7, nutrients: "Vit C, Iron, Vit E" },
          { meal: "Dinner", time: "7 PM", short: "Lemon-herb chicken tray", food: "115g chicken (from Sunday's batch, defrosted) tossed with lemon, garlic and dried oregano, roasted on one tray with 200g halved baby potatoes, 1 zucchini and 1/2 capsicum in 1 tsp oil at 210°C for 25 min + 80g Greek yogurt tzatziki (cucumber, garlic, mint)", kcal: 470, protein: 50, fiber: 7, nutrients: "B6, Niacin, Potassium, Vit C" },
        ],
        tip: "The long run earns the biggest breakfast of the week: get the yogurt pancakes in within 60-90 minutes of finishing so you get protein and carbs together. Blend the batter before you go out and it's 6 minutes in the pan when you're back. Dinner is one tray start to finish. Move Sunday's paneer, bhuna masala, moong dal and rice from the freezer to the fridge tonight.",
      },
      {
        dow: "sun", day: "Sunday", emoji: "🍛", title: "Hyderabadi Sunday",
        meals: [
          { meal: "Breakfast", time: "9 AM", short: "Paneer-egg bhurji + roti", food: "80g light paneer (defrosted) crumbled with 1 egg into 1/3 cup bhuna masala (from Sunday's batch) with 1/4 cup peas, turmeric and a pinch of garam masala, in 1/2 tsp oil + 1 small roti + coriander", kcal: 425, protein: 29, fiber: 6, nutrients: "Calcium, B12, Choline, Folate" },
          { meal: "Snack", time: "11 AM", short: "Papaya chia yogurt", food: "150g Greek yogurt + 1 cup papaya cubes + 1 tsp chia + a pinch of cinnamon", kcal: 170, protein: 17, fiber: 4, nutrients: "Vit C, Vit A, Calcium" },
          { meal: "Lunch", time: "1:30 PM", short: "Khatti dal + rice", food: "Hyderabadi khatti dal: 1 cup moong dal (from Sunday's batch, defrosted) simmered with 1 chopped tomato and 1/2 tsp tamarind, finished with a garlic, dried chilli, cumin and curry-leaf tadka in 1/2 tsp ghee + 1/2 cup brown rice (from Sunday's batch) + cabbage poriyal (1 cup shredded cabbage, mustard, 1 tbsp grated coconut, 1/2 tsp oil) + 100g Greek yogurt", kcal: 460, protein: 29, fiber: 13, nutrients: "Folate, Iron, Vit C, Calcium" },
          { meal: "Snack", time: "4 PM", short: "Chaas + boiled egg", food: "1 glass masala chaas (150g low-fat curd, water, roasted cumin, mint, black salt) + 1 boiled egg + cucumber slices — have it while next week's prep is going", kcal: 175, protein: 13, fiber: 1, nutrients: "Calcium, Probiotics, B12" },
          { meal: "Dinner", time: "7 PM", short: "Light paneer tikka masala", food: "80g light paneer (defrosted) marinated in 50g Greek yogurt + Kashmiri chilli + garam masala, seared with capsicum and onion chunks in 1/2 tsp oil, then folded into 1/3 cup bhuna masala (from Sunday's batch) loosened with 2 tbsp low-fat curd and crushed kasuri methi + 1 small roti + kachumber", kcal: 425, protein: 29, fiber: 8, nutrients: "Calcium, Phosphorus, Vit C, Lycopene" },
        ],
        tip: "A slow Hyderabadi-style Sunday. Khatti dal is the tangy, garlicky dal Hyderabad is known for, and tamarind does the work here, no ghee flood needed. The tikka masala gets its 'restaurant' body from the bhuna masala + yogurt instead of cream, so let it simmer 3-4 min before adding the paneer. Have the 4 PM chaas while next week's prep runs.",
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
          "Chicken breast 800g raw (cooks down to ~580g = 5 portions of ~115g: Mon dinner, Tue lunch, Wed lunch, Thu lunch, Sat dinner)",
          "Light/low-fat paneer, 1 block ~250g (Wed post-run 80g + Sun breakfast 80g + Sun dinner 80g; freeze the Sunday 160g the day you buy it)",
          "Wild-caught salmon 2 fillets, ~140g each, fresh or frozen from a reputable counter (Tue dinner + Fri dinner)",
          "Eggs, 18 (13 needed: Mon breakfast 2, Tue breakfast 2 + 1 white, Wed breakfast 2, Thu dinner 1, Fri lunch 1, Sat post-run 1, Sat lunch 1, Sun breakfast 1, Sun snack 1 — the rest are spare boiled-egg snacks)",
          "Greek yogurt ~1.75kg (a 1kg tub + a 750g tub, or 2 x 1kg: Mon 220g, Tue 150g, Wed 180g, Thu 300g, Fri 320g, Sat 280g, Sun 300g)",
          "Low-fat plain curd (Indian-style) ~550g, a 750g / 2lb tub is easiest (chicken marinade 150g, Mon chaas 150g + mint dip 50g, Sun chaas 150g, Sun tikka masala 30g)",
        ],
      },
      {
        name: "Legumes & Cans",
        items: [
          "Dried chickpeas 200g for the Sunday batch, ~3.2 cups cooked (Mon lunch 3/4 + Wed lunch 1/2 + Thu snack 1/3 + Fri lunch 1/2 + Sat lunch 1/2 = 2.6 cups, ~1/2 cup spare). Or use 2 x 400g cans, drained",
          "Yellow moong dal (split, skinned) 130g for the Sunday batch, ~2.8 cups cooked (Thu breakfast 1/2 + Thu dinner 1 + Sun lunch 1 = 2.5 cups)",
          "Crushed tomatoes, 1 x 400g can (bhuna masala base)",
          "Roasted chana (bhuna chana), small pack (Mon snack 20g + Sat snack 20g)",
          "Makhana (fox nuts), small pack (Mon snack 25g; keeps for months)",
          "White miso paste: use up last week's tub (Fri dressing 1 tsp + Fri dip 1/2 tsp)",
          "Tamarind paste: use last week's jar (Sun khatti dal, 1/2 tsp)",
        ],
      },
      {
        name: "Grains & Wraps",
        items: [
          "Brown basmati rice 250g (~1.33 cups dry for the Sunday batch, ~4 cups cooked: Tue lunch 1/2, Tue dinner 1/2, Wed post-run 3/4, Thu breakfast 1/2, Thu lunch 1/2, Fri dinner 1/2, Sun lunch 1/2 = 3.75 cups)",
          "Whole wheat flour (atta), or a pack of store-bought whole wheat rotis (6 small: Mon breakfast, Mon lunch, Mon dinner, Thu dinner, Sun breakfast, Sun dinner)",
          "Small whole wheat pitas, 1 pack (Wed lunch + Sat lunch; freeze the rest)",
          "Whole grain bread: use last week's frozen loaf if there's any left, otherwise a small loaf (3 slices: Tue breakfast, Wed breakfast, Sat pre-run)",
          "Soba noodles 40g: use last week's pack (Fri lunch)",
          "Rolled oats: use last week's pack (Fri 1/4 cup + Sat 1/3 cup)",
        ],
      },
      {
        name: "Vegetables",
        items: [
          "Spinach 300g (Mon omelette 30g, Tue namul 150g, Wed shakshuka 30g, Thu dal 80g)",
          "Brown onions (5: 3 for the bhuna masala + Mon omelette and dinner, Thu sukka, Sun tikka)",
          "Red onions (2: Mon + Sun kachumber, Wed fattoush + skewers, Sat salad)",
          "Tomatoes (7: Mon omelette + kachumber, Wed fattoush, Thu dal, Sat salad, Sun dal + kachumber) + 2 more for the bhuna masala",
          "Cucumbers (6 small or 3 English: Mon raita, kachumber + snack, Tue oi-muchim, Wed fattoush + tzatziki, Thu kosambari, Fri salad + sunomono, Sat salad + tzatziki, Sun snack + kachumber)",
          "Capsicum (3: Mon sabzi 1/2, Wed skewers 1, Sat tray 1/2, Sun tikka 1/2 — 1/2 spare)",
          "Cauliflower, 1 small head or a bag of florets (Mon tawa sabzi 100g; roast the rest as a bonus side)",
          "Green beans 150g (Thu palya 100g)",
          "Cabbage, 1 small (Tue salad 1/2 cup, Fri soba 1 cup, Sun poriyal 1 cup)",
          "Carrots (4: Tue omelette + salad, Thu kosambari, Fri salad)",
          "Romaine, 2 hearts (Tue lettuce cups, Wed fattoush, Sat salad)",
          "Bok choy (2 small heads: Fri dinner)",
          "Mushrooms 150g (Tue dinner 75g + Fri dinner 75g)",
          "Zucchini (1: Sat tray)",
          "Baby potatoes 200g (Sat tray)",
          "Sweet potato, 1 medium ~150g (Fri snack)",
          "Frozen peas: use last week's bag (Sun bhurji 1/4 cup)",
          "Spring onions (1 bunch: Tue omelette, Fri salmon)",
          "Garlic (2 bulbs)",
          "Fresh ginger (1 large piece)",
          "Green chillies (5: bhuna masala 2 + cooking)",
          "Curry leaves (2 sprigs: Thu pongal, neer mor, sukka, sundal, dal; Sun dal + poriyal)",
          "Fresh coriander (1 big bunch)",
          "Fresh mint (1 bunch: raita, chaas, mint dip, both tzatzikis)",
          "Grated coconut: use last week's frozen pack (Thu sukka 1 tbsp + palya + sundal 1 tsp, Sun poriyal 1 tbsp)",
          "Avocado (1: Sat salad 1/4; the rest is a bonus toast topping)",
        ],
      },
      {
        name: "Fruits",
        items: [
          "Papaya, 1 small (Mon 1 cup + Sun 1 cup; buy it a little under-ripe so it lasts to Sunday)",
          "Berries 250g, fresh or frozen (Tue 1/2 cup + Sat 1/2 cup)",
          "Bananas (2: Wed pre-run 1 + Sat pre-run 1/2 and pancakes 1/2)",
          "Kiwis (2: Tue + Fri)",
          "Oranges (2: Wed + Sat)",
          "Apple (1: Tue)",
          "Pear (1: Fri)",
          "Guava (1: Thu) — or swap for an apple",
          "Lemons (5) + limes (2)",
        ],
      },
      {
        name: "Fats & Extras",
        items: [
          "Cooking oil (light olive or sunflower) + extra virgin olive oil",
          "Sesame oil",
          "Ghee (Mon makhana + roti, Thu pongal 1 tsp + dal tadka, Sun dal tadka: about 3 tsp total)",
          "Peanut butter, natural (Tue snack + Wed pre-run, 1 tbsp each)",
          "Almonds 40g (Wed 10, Fri 10, Sat 10)",
          "Cashews, a small handful (Thu pongal, 3)",
          "Pumpkin seeds (Fri bowl, 1 tbsp)",
          "Chia seeds (Tue 1 tbsp, Fri 1 tsp, Sun 1 tsp)",
          "Honey",
          "Low-sodium soy sauce",
          "Rice vinegar (Tue cucumber salad + chicken, Fri dressing + sunomono)",
          "Sesame seeds (garnish)",
          "Baking paper (Fri salmon parcel)",
        ],
      },
      {
        name: "Spices — check cupboard first",
        items: [
          "Cumin seeds + ground cumin",
          "Coriander powder",
          "Turmeric",
          "Kashmiri red chilli powder",
          "Garam masala",
          "Tandoori masala (optional — Kashmiri chilli + garam masala works)",
          "Kasuri methi (dried fenugreek leaves) + amchur (dry mango powder)",
          "Chaat masala + black salt",
          "Mustard seeds + hing (asafoetida)",
          "Dried red chillies",
          "Black peppercorns (Thu pongal + sukka)",
          "Smoked paprika + dried oregano",
          "Gochugaru (Korean red chilli flakes)",
          "Cinnamon",
        ],
      },
      {
        name: "Drinks",
        items: [
          "Green tea",
          "Coffee + low-fat milk (Thu filter coffee)",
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
    note: "Sunday, ~70 minutes total. Five bases this week: chicken, chickpeas, moong dal, brown rice and a big pan of bhuna masala (the onion-tomato base that turns into chana masala, shakshuka, bhurji and tikka masala). Soak the chickpeas Saturday night; everything else starts at once on Sunday.",
    multitask: "Chickpeas (step 1, pressure cooker, soaked overnight) and brown rice (step 3, hob) start at minute 0 while the chicken marinates (step 4). Once the chickpeas are out of the cooker (~25 min), the moong dal goes in (step 2). The chicken goes into the oven at ~15 min. While all of that cooks, make the bhuna masala on the second burner (step 5), then portion the paneer and fish (step 6), chop (step 7), and pack and label everything (step 8).",
    steps: [
      { num: 1, task: "Chickpeas", how: "Soak 200g dried chickpeas in plenty of water Saturday night. Drain, then pressure-cook with fresh water to cover by 5cm, 1/2 tsp salt and a bay leaf (optional) for 5-6 whistles (or ~15 min at pressure; ~75 min simmering without a cooker) until creamy inside. Drain, keep plain. Makes ~3.2 cups. Portions: Mon lunch 3/4 cup, Wed lunch 1/2 cup, Thu snack 1/3 cup in the fridge; Fri lunch 1/2 cup + Sat lunch 1/2 cup FROZEN (move Thu night and Fri night). ~1/2 cup spare to snack on. Covers Mon lunch (chana masala) + Wed lunch (fattoush) + Thu snack (sundal) + Fri lunch (miso soba salad) + Sat lunch (Greek salad).", timing: "0-25 min" },
      { num: 2, task: "Yellow Moong Dal", how: "Rinse 130g yellow moong dal and pressure-cook with 450ml water and 1/2 tsp turmeric for 3 whistles (or simmer ~25 min) until soft but still thick. Whisk lightly, salt lightly and keep plain, because each dish adds its own tempering. Makes ~2.8 cups. Portions: Thu breakfast 1/2 cup + Thu dinner 1 cup in one container, Sun lunch 1 cup in another, both FROZEN (move Wed night and Sat night). Covers Thu breakfast (pongal) + Thu dinner (palak moong dal) + Sun lunch (khatti dal).", timing: "25-45 min" },
      { num: 3, task: "Brown Basmati Rice", how: "Rinse and cook 250g (~1.33 cups) brown basmati in 3.25 cups water, ~35 min, for ~4 cups cooked. Spread on a tray to cool within an hour, then portion: Tue lunch 1/2, Tue dinner 1/2 and Wed post-run 3/4 cup in the fridge; Thu breakfast 1/2 + Thu lunch 1/2 (one container), Fri dinner 1/2 and Sun lunch 1/2 FROZEN, each moved to the fridge the night before. Covers Tue lunch + Tue dinner + Wed post-run + Thu breakfast (pongal) + Thu lunch + Fri dinner + Sun lunch.", timing: "0-35 min" },
      { num: 4, task: "Neutral Yogurt-Marinated Chicken", how: "Cut 800g chicken breast into 5 even pieces and marinate in 150g low-fat curd + 1 tbsp ginger-garlic paste + juice of 1/2 lemon + 1/2 tsp turmeric + 1/2 tsp black pepper + 1 tsp oil + salt for 15 min or more. Keep it neutral so each day re-seasons it: tandoori tikka, gochugaru lettuce cups, Middle-Eastern fattoush, pepper sukka, lemon-herb tray. Bake at 200°C for 22-25 min until 74°C inside, rest 5 min, then split into 5 portions of ~115g. Mon dinner, Tue lunch and Wed lunch in the fridge (eat within 4 days); Thu lunch and Sat dinner FROZEN (move Wed night and Fri night). Covers Mon dinner + Tue lunch + Wed lunch + Thu lunch + Sat dinner.", timing: "0-40 min" },
      { num: 5, task: "Bhuna Masala (onion-tomato base)", how: "Heat 1 tbsp oil, add 1 tsp cumin seeds, then 3 finely chopped onions and cook 12-15 min, stirring, until deep golden. Add 1.5 tbsp ginger-garlic paste and 2 slit green chillies for 1 min, then 1 tsp each coriander powder and Kashmiri chilli, 1/2 tsp turmeric and 1/2 tsp garam masala for 30 sec. Add the 400g can of crushed tomatoes + 2 chopped fresh tomatoes and salt, and cook 10-12 min until the oil separates at the edges. Makes ~2 cups. Portions: Mon lunch 1/2 cup + Wed breakfast 1/2 cup in the fridge; Sun breakfast 1/3 cup + Sun dinner 1/3 cup FROZEN in one container (move Sat night). A few spoonfuls spare to stir into any dal. Covers Mon lunch (chana masala) + Wed breakfast (shakshuka) + Sun breakfast (bhurji) + Sun dinner (tikka masala).", timing: "10-40 min" },
      { num: 6, task: "Portion Paneer + Fish", how: "Cut the 250g paneer into 3 portions of ~80g. Keep Wednesday's portion in the fridge in a container of water (change it every 2 days), and freeze the two Sunday portions (move Sat night). Freeze the 2 salmon fillets as single portions (unless Tuesday's is bought fresh and cooked within 2 days) and thaw each in the fridge the night before: Mon night (Tue dinner), Thu night (Fri dinner).", timing: "5 min" },
      { num: 7, task: "Chop & Wash", how: "Make a small jar of ginger-garlic paste (enough for the chicken, masala and the week), cut the cauliflower into florets, trim the green beans, shred 1/2 the cabbage (for Tue + Fri), and wash and dry the romaine. Store each in a small container so weeknight cooking is mostly assembly.", timing: "10 min" },
      { num: 8, task: "Pack + Label", how: "Pack almond bags (10, 10, 10). Chicken, chickpeas, rice, masala and paneer go into labeled containers on one fridge shelf. Write the move-to-fridge night on every frozen container: chicken Wed + Fri, chickpeas Thu + Fri, moong dal Wed + Sat, rice Wed, Thu + Sat, masala + paneer Sat, salmon Mon + Thu.", timing: "10 min" },
    ],
    newIngredients: [
      { name: "Bhuna masala", desc: "The slow-cooked onion-tomato-spice base behind most North Indian curries. 'Bhuna' means cooked down until the oil separates, which is where all the flavour comes from. Making one batch on Sunday means chana masala, shakshuka, bhurji and tikka masala each take 10 minutes, and you control the oil (1 tbsp for the whole batch)." },
      { name: "Makhana (fox nuts)", desc: "Puffed lotus seeds, sold in bags at Indian grocers. Dry-roast them 5 minutes until they crunch, then toss with a little ghee and chaat masala: a light, popcorn-like snack with some protein and magnesium." },
      { name: "Kasuri methi + amchur", desc: "Kasuri methi is dried fenugreek leaf: crush a pinch between your palms over the pan at the end for that 'restaurant' aroma. Amchur is dried green mango powder and adds a sour note without lemon. Both keep for months." },
      { name: "Light paneer", desc: "Lower-fat paneer (often labelled 'lite' or 'low fat') has noticeably more protein per calorie than regular paneer. It freezes well: thaw in the fridge overnight and soak in warm water for 10 minutes before cooking to keep it soft." },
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
