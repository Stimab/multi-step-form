import { plans } from "./formOptions";

export default function SelectPlan({
  isMonthly,
  setIsMonthly,
  selectedPlan,
  setSelectedPlan,
}) {
  return (
    <div>
      <div className="heading">Select your plan</div>
      <p className="heading-p">
        You have the option of monthly or yearly billing
      </p>

      <div className="mt-5 md:mt-9 flex flex-col gap-3 md:gap-4">
        <div className="flex flex-col md:flex-row gap-2 md:gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`plan-container ${selectedPlan === plan.id ? "selected-plan" : ""}`}
            >
              <span>
                <img src={plan.icon} alt="" />
              </span>
              <div className="-mt-1 md:mt-8">
                <span className="plan-type">{plan.name}</span>
                <p className="plan-amount">
                  ${isMonthly ? plan.monthlyPrice : plan.yearlyPrice}/
                  {isMonthly ? "mo" : "yr"}
                </p>
                {!isMonthly && <p className="month-free">2 months free</p>}
              </div>
            </div>
          ))}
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
