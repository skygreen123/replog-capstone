const API_BASE_URL = "http://localhost:5000/api";

const ApiService = {
  // POST /api/auth/login
  async login(credentials) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
      });
      if (!res.ok) throw new Error("API offline");
      return await res.json();
    } catch {
      return { user: credentials, token: "mock-jwt-token" };
    }
  },

  // GET /api/workouts
  async getWorkouts() {
    try {
      const res = await fetch(`${API_BASE_URL}/workouts`);
      if (!res.ok) throw new Error("API offline");
      return await res.json();
    } catch {
      return JSON.parse(localStorage.getItem("replog_workouts")) || INITIAL_WORKOUTS;
    }
  },

  // POST /api/workouts
  async createWorkout(workoutData) {
    try {
      const res = await fetch(`${API_BASE_URL}/workouts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(workoutData)
      });
      if (!res.ok) throw new Error("API offline");
      return await res.json();
    } catch {
      return workoutData;
    }
  }
};