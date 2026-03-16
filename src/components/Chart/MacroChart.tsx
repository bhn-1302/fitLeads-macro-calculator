import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts"

import type { MacroResult } from "../../types/UserData"
import type { JSX } from "react"

interface Props {
  result: MacroResult
}

const COLORS = ["#ff6384", "#36a2eb", "#ffce56"]

export default function MacroChart({ result }: Props): JSX.Element {

  const data = [
    { name: "Proteína", value: result.protein },
    { name: "Carboidratos", value: result.carbs },
    { name: "Gorduras", value: result.fats }
  ]

  return (
    <PieChart width={320} height={300}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        outerRadius={100}
        dataKey="value"
        label
      >
        {data.map((_, index) => (
          <Cell key={index} fill={COLORS[index]} />
        ))}
      </Pie>

      <Tooltip />
      <Legend />
    </PieChart>
  )
}