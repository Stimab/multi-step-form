import { BrowserRouter, Routes, Route } from "react-router-dom";
import PersonalInfo from "./PersonalInfo";
import SelectPlan from "./SelectPlan";

export default function Contents({ isMonthly, setIsMonthly }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PersonalInfo />} />
        <Route
          path="/select-plan"
          element={
            <SelectPlan isMonthly={isMonthly} setIsMonthly={setIsMonthly} />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
