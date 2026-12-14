import { BrowserRouter, Routes, Route } from "react-router-dom";
import PersonalInfo from "./PersonalInfo";
import SelectPlan from "./SelectPlan";

export default function Contents() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PersonalInfo />} />
        <Route path="/select-plan" element={<SelectPlan />} />
      </Routes>
    </BrowserRouter>
  );
}
