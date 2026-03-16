import { useState } from "react";
import MacroForm from "./components/Form/MacroForm";
import MacroResult from "./components/Result/MacroResult";
import { calculateMacros } from "./utils/calculateMacros";
import {
  type UserData,
  type MacroResult as ResultType,
} from "./types/UserData";
import Footer from "./components/Footer/Footer";

function App() {
  const [result, setResult] = useState<ResultType | null>(null);

  const handleSubmit = (data: UserData) => {
    const macros = calculateMacros(data);
    setResult(macros);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", cursor: "default" }}>FitLeads Macro Calculator</h1>

      <MacroForm onSubmit={handleSubmit} />

      {result && <MacroResult result={result} />}
      <Footer />
    </div>
  );
}

export default App;
