import { useState } from "react";
import arcadeIcon from "../assets/images/icon-arcade.svg";
import advancedIcon from "../assets/images/icon-advanced.svg";
import proIcon from "../assets/images/icon-pro.svg";

export default function SelectPlan() {
  const [isMonthly, setIsMonthly] = useState(true);
  const [plan, setPlan] = useState("");

  return (
    <div>
      <div className="heading">Select your plan</div>
      <p className="heading-p">
        You have the option of monthly or yearly billing
      </p>

      <div className="mt-5">
        <div className="plan-container ">
          <span>
            <img src={arcadeIcon} alt="" />
          </span>
          <div className="-mt-1">
            <span className="plan-type">Arcade</span>
            {isMonthly && <p className="plan-amount">$9/mo</p>}
            {!isMonthly && (
              <div className="flex flex-col gap-1">
                <p>$90/yr</p>
                <p>2 months free</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
