import { useState } from "react";
import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";

export default function SelectPlan() {
  const [isMonthly, setIsMonthly] = useState(false);
  const [plan, setPlan] = useState("");

  return (
    <div>
      <div className="heading">Select your plan</div>
      <p className="heading-p">
        You have the option of monthly or yearly billing
      </p>

      <div className="mt-5 flex flex-col gap-3">
        {/* Arcade */}
        <div className="plan-container ">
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
        <div className="plan-container ">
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
        <div className="plan-container ">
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
        <div>
          <span></span>
        </div>
      </div>
    </div>
  );
}
