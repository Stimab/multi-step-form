import { Routes, Route } from "react-router-dom";
import PersonalInfo from "./PersonalInfo";
import SelectPlan from "./SelectPlan";

export default function Contents({ isMonthly, setIsMonthly, setPage }) {
  return (
    <Routes>
      <Route path="/" element={<PersonalInfo setPage={setPage} />} />
      <Route
        path="/select-plan"
        element={
          <SelectPlan isMonthly={isMonthly} setIsMonthly={setIsMonthly} />
        }
      />
    </Routes>
  );
}
