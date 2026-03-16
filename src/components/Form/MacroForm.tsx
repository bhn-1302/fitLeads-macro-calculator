import { useState } from "react";
import type { UserData } from "../../types/UserData";
import { FormContainer, Input, Select, Button } from "./FormStyles";

interface Props {
  onSubmit: (data: UserData) => void;
}

export default function MacroForm({ onSubmit }: Props) {
  const [weight, setWeight] = useState("");
  const [heigth, setHeigth] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [activityLevel, setActivityLevel] = useState("1.2");
  const [goal, setGoal] = useState<"lose" | "maintain" | "gain">("maintain");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data: UserData = {
      weight: Number(weight),
      height: Number(heigth),
      age: Number(age),
      gender,
      activityLevel: Number(activityLevel),
      goal,
    };

    onSubmit(data);
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <h2>Dados do aluno</h2>

      <Input
        placeholder="Peso (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <Input
        placeholder="Altura (cm)"
        value={heigth}
        onChange={(e) => setHeigth(e.target.value)}
      />

      <Input
        placeholder="Idade"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <Select
        value={gender}
        onChange={(e) => setGender(e.target.value as "male" | "female")}
      >
        <option value="male">Masculino</option>
        <option value="female">Feminino</option>
      </Select>

      <Select
        value={activityLevel}
        onChange={(e) => setActivityLevel(e.target.value)}
      >
        <option value="1.2">Sedentário</option>
        <option value="1.375">Atividade leve</option>
        <option value="1.55">Atividade moderada</option>
        <option value="1.725">Atividade intensa</option>
      </Select>

      <Select
        value={goal}
        onChange={(e) =>
          setGoal(e.target.value as "lose" | "maintain" | "gain")
        }
      >
        <option value="lose">Emagrecimento</option>
        <option value="maintain">Manutenção</option>
        <option value="gain">Ganho de massa</option>
      </Select>

      <Button type="submit">Calcular macros</Button>
    </FormContainer>
  );
}
