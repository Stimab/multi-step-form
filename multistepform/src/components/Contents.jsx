import { Routes, Route } from "react-router-dom";
import PersonalInfo from "./PersonalInfo";
import SelectPlan from "./SelectPlan";
import PickAddOns from "./PickAddOns";
import FinishingUp from "./FinishingUp";
import ThankYou from "./ThankYou";

export default function Contents({
  isMonthly,
  setIsMonthly,
  selectedPlan,
  setSelectedPlan,
  selectedAddOns,
  setSelectedAddOns,
  dispatch,
}) {
  return (
    <Routes>
      <Route path="/" element={<PersonalInfo dispatch={dispatch} />} />
      <Route
        path="/select-plan"
        element={
          <SelectPlan
            isMonthly={isMonthly}
            setIsMonthly={setIsMonthly}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
          />
        }
      />
      <Route
        path="/pick-add-ons"
        element={
          <PickAddOns
            isMonthly={isMonthly}
            selectedAddOns={selectedAddOns}
            setSelectedAddOns={setSelectedAddOns}
          />
        }
      />
      <Route
        path="/finishing-up"
        element={
          <FinishingUp
            isMonthly={isMonthly}
            selectedPlan={selectedPlan}
            selectedAddOns={selectedAddOns}
            dispatch={dispatch}
          />
        }
      />
      <Route path="/thank-you" element={<ThankYou />} />
    </Routes>
  );
}
