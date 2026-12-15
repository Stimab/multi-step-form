import { Routes, Route } from "react-router-dom";
import PersonalInfo from "./PersonalInfo";
import SelectPlan from "./SelectPlan";

export default function Contents({ isMonthly, setIsMonthly, dispatch }) {
  return (
    <Routes>
      <Route path="/" element={<PersonalInfo dispatch={dispatch} />} />
      <Route
        path="/select-plan"
        element={
          <SelectPlan isMonthly={isMonthly} setIsMonthly={setIsMonthly} />
        }
      />
    </Routes>
  );
}
