export interface UserData {
  weight: number;
  height: number;
  age: number;
  gender: "male" | "female";
  activityLevel: number;
  goal: "lose" | "maintain" | "gain";
}

export interface MacroResult {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}
