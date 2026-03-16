import { type UserData, type MacroResult } from "../types/UserData";

export function calculateMacros(data: UserData): MacroResult {
  const { weight, height, age, gender, activityLevel, goal } = data;

  const bmr =
    gender === "male"
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;

  let calories = bmr * activityLevel;

  if (goal === "lose") calories -= 300;
  if (goal === "gain") calories += 300;

  const protein = weight * 2;
  const fats = (calories * 0.25) / 9;
  const carbs = (calories - protein * 4 - fats * 9) / 4;

  return {
    calories: Math.round(calories),
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fats: Math.round(fats),
  };
}
