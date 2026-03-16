import type { JSX } from "react";
import type { MacroResult as ResultType } from "../../types/UserData";
import MacroChart from "../Chart/MacroChart";
import { ResultContainer, MacroGrid, MacroCard, Value } from "./ResultStyles";

interface Props {
  result: ResultType;
}

export default function MacroResult({ result }: Props): JSX.Element {
  return (
    <ResultContainer>
      <h2>Resultado</h2>

      <MacroGrid>
        <MacroCard color="#ffe8e8">
          <p>Calorias</p>
          <Value>{result.calories} kcal</Value>
        </MacroCard>

        <MacroCard color="#e8f1ff">
          <p>Proteína</p>
          <Value>{result.protein} g</Value>
        </MacroCard>

        <MacroCard color="#fff6d6">
          <p>Carboidratos</p>
          <Value>{result.carbs} g</Value>
        </MacroCard>

        <MacroCard color="#e8fff2">
          <p>Gorduras</p>
          <Value>{result.fats} g</Value>
        </MacroCard>
      </MacroGrid>

      <MacroChart result={result} />
    </ResultContainer>
  );
}
