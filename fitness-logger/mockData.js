const MOCK_EXERCISES = [
  { id: 1, name: "Push-up", muscle_group: "Chest", equipment: "Bodyweight" },
  { id: 2, name: "Bench Press", muscle_group: "Chest", equipment: "Barbell" },
  { id: 3, name: "Pull-up", muscle_group: "Back", equipment: "Bodyweight" },
  { id: 4, name: "Barbell Row", muscle_group: "Back", equipment: "Barbell" },
  { id: 5, name: "Goblet Squat", muscle_group: "Legs", equipment: "Dumbbell" },
  { id: 6, name: "Lunges", muscle_group: "Legs", equipment: "Bodyweight" },
  { id: 7, name: "Plank (Seconds)", muscle_group: "Core", equipment: "Bodyweight" }
];

const INITIAL_WORKOUTS = [
  {
    id: 101,
    title: "Morning Upper Body",
    date: "2026-12-04",
    duration: 40,
    exercise: "Push-up",
    muscle: "Chest",
    sets: 4,
    reps: 20,
    weight: 0
  },
  {
    id: 102,
    title: "Leg Day Strength",
    date: "2026-12-02",
    duration: 50,
    exercise: "Goblet Squat",
    muscle: "Legs",
    sets: 3,
    reps: 12,
    weight: 20
  }
];