import React, { useState } from "react";

export default function CalorieTracker() {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [breakfast, setBreakfast] = useState("");
  const [lunch, setLunch] = useState("");
  const [dinner, setDinner] = useState("");
  const [snacks, setSnacks] = useState("");
  const [totalCalories, setTotalCalories] = useState(null);
  const [remainingCalories, setRemainingCalories] = useState(null);

  const handleCalculate = () => {
    // Validation
    if (
      !name ||
      !goal ||
      !breakfast ||
      !lunch ||
      !dinner ||
      !snacks ||
      goal <= 0 ||
      breakfast < 0 ||
      lunch < 0 ||
      dinner < 0 ||
      snacks < 0
    ) {
      alert("Please fill all fields with valid positive values.");
      return;
    }

    const total =
      Number(breakfast) + Number(lunch) + Number(dinner) + Number(snacks);
    const remaining = Number(goal) - total;

    setTotalCalories(total);
    setRemainingCalories(remaining);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "30px auto", fontFamily: "Arial" }}>
      <h2>Calorie Tracker App</h2>
      <div>
        <label>Name: </label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label>Daily Calorie Goal: </label>
        <input
          type="number"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
      </div>
      <div>
        <label>Breakfast Calories: </label>
        <input
          type="number"
          value={breakfast}
          onChange={(e) => setBreakfast(e.target.value)}
        />
      </div>
      <div>
        <label>Lunch Calories: </label>
        <input
          type="number"
          value={lunch}
          onChange={(e) => setLunch(e.target.value)}
        />
      </div>
      <div>
        <label>Dinner Calories: </label>
        <input
          type="number"
          value={dinner}
          onChange={(e) => setDinner(e.target.value)}
        />
      </div>
      <div>
        <label>Snacks Calories: </label>
        <input
          type="number"
          value={snacks}
          onChange={(e) => setSnacks(e.target.value)}
        />
      </div>

      <button
        onClick={handleCalculate}
        style={{
          marginTop: "10px",
          padding: "8px 16px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Calculate Calories
      </button>

      {totalCalories !== null && (
        <div style={{ marginTop: "20px" }}>
          <h3>Results</h3>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Daily Calorie Goal:</strong> {goal}</p>
          <p><strong>Total Calories Consumed:</strong> {totalCalories}</p>
          <p>
            <strong>Remaining Calories:</strong>{" "}
            <span
              style={{
                color: remainingCalories < 0 ? "red" : "green",
                fontWeight: "bold",
              }}
            >
              {remainingCalories}
            </span>
          </p>
          <p
            style={{
              color: remainingCalories < 0 ? "red" : "green",
              fontWeight: "bold",
            }}
          >
            {remainingCalories < 0
              ? "You exceeded your daily calorie goal!"
              : "You are within your daily goal!"}
          </p>
        </div>
      )}
    </div>
  );
}
