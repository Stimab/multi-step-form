import { useReducer, useState } from "react";
import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";

export default function SelectPlan({ isMonthly, setIsMonthly }) {
  function reducer(state, action) {
    if (action.type === "arcade") {
      return { plan: action.payload };
    }
    if (action.type === "advanced") {
      return { plan: action.payload };
    }
    if (action.type === "pro") {
      return { plan: action.payload };
    }
  }

  const [state, dispatch] = useReducer(reducer, { plan: "" });

  return (
    <div>
      <div className="heading">Select your plan</div>
      <p className="heading-p">
        You have the option of monthly or yearly billing
      </p>

      <div className="mt-5 flex flex-col gap-3">
        {/* Arcade */}
        <div
          onClick={() => dispatch({ type: "arcade", payload: "arcade" })}
          className={`plan-container ${state.plan === "arcade" ? "selected-plan" : "plan-container"}`}
        >
          <span>
            <img src={arcadeIcon} alt="" />
          </span>
          <div className="-mt-1">
            <span className="plan-type">Arcade</span>
            {isMonthly && <p className="plan-amount">$9/mo</p>}
            {!isMonthly && (
              <div className="yearly-offer">
                <p className="plan-amount">$90/yr</p>
                <p className="month-free">2 months free</p>
              </div>
            )}
          </div>
        </div>

        {/* Advanced */}
        <div
          onClick={() => dispatch({ type: "advanced", payload: "advanced" })}
          className={`plan-container ${state.plan === "advanced" ? "selected-plan" : "plan-container"}`}
        >
          <span>
            <img src={advancedIcon} alt="" />
          </span>
          <div className="-mt-1">
            <span className="plan-type">Advanced</span>
            {isMonthly && <p className="plan-amount">$12/mo</p>}
            {!isMonthly && (
              <div className="yearly-offer">
                <p className="plan-amount">$120/yr</p>
                <p className="month-free">2 months free</p>
              </div>
            )}
          </div>
        </div>

        {/* Pro */}
        <div
          onClick={() => dispatch({ type: "pro", payload: "pro" })}
          className={`plan-container ${state.plan === "pro" ? "selected-plan" : "plan-container"}`}
        >
          <span>
            <img src={arcadeIcon} alt="" />
          </span>
          <div className="-mt-1">
            <span className="plan-type">Pro</span>
            {isMonthly && <p className="plan-amount">$15/mo</p>}
            {!isMonthly && (
              <div className="yearly-offer">
                <p className="plan-amount">$150/yr</p>
                <p className="month-free">2 months free</p>
              </div>
            )}
          </div>
        </div>

        {/* month and year toggle */}
        <div className="mt-3 flex items-center justify-center gap-6 rounded-lg bg-blue-50 py-3">
          <span
            className={`text-[14px] font-medium ${
              isMonthly ? "text-blue-950" : "text-gray-500"
            }`}
          >
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-label="Monthly billing"
            aria-checked={isMonthly}
            onClick={() => setIsMonthly(!isMonthly)}
            className="flex h-5 w-10 items-center rounded-full bg-blue-950 px-1"
          >
            <span
              className={`h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                isMonthly ? "translate-x-0" : "translate-x-5"
              }`}
            />
          </button>
          <span
            className={`text-[14px] font-medium ${
              isMonthly ? "text-gray-500" : "text-blue-950"
            }`}
          >
            Yearly
          </span>
        </div>
      </div>
    </div>
  );
}
