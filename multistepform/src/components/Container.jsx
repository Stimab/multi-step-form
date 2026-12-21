import Contents from "./Contents";
import NavBar from "./NavBar";
import PageNav from "./PageNav";
import { useReducer, useState } from "react";

export default function Container() {
  const [isMonthly, setIsMonthly] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  function reducer(state, action) {
    if (action.type === "1") {
      return { page: action.payload };
    }
    if (action.type === "2") {
      return { page: action.payload };
    }
    if (action.type === "3") {
      return { page: action.payload };
    }
    if (action.type === "4") {
      return { page: action.payload };
    }
    if (action.type === "5") {
      return { page: action.payload };
    }
  }

  const [state, dispatch] = useReducer(reducer, { page: "1" });

  return (
    <div className="relative h-screen md:static md:flex md:m-auto md:w-[75%] md:bg-white md:h-[98.6%] md:p-5 md:rounded-3xl md:gap-10">
      <div className="shrink-0">
        <NavBar state={state} dispatch={dispatch} />
      </div>
      <div className="flex-1 px-10">
        <div className="absolute md:static top-24.5 left-1/2 -translate-x-1/2 w-[92%] max-h-[calc(100vh-12.625rem)] overflow-y-auto md:translate-x-0 md:left-0 px-6.5 pt-6 pb-8 rounded-lg bg-white">
          <Contents
            isMonthly={isMonthly}
            setIsMonthly={setIsMonthly}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
            selectedAddOns={selectedAddOns}
            setSelectedAddOns={setSelectedAddOns}
            dispatch={dispatch}
          />
        </div>
        <div className="absolute md:static bottom-0 bg-white w-full py-6 px-4 ">
          <PageNav
            state={state}
            dispatch={dispatch}
            selectedPlan={selectedPlan}
          />
        </div>
      </div>
    </div>
  );
}
