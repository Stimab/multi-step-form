import { useNavigate } from "react-router-dom";
import { addOns, plans } from "./formOptions";

export default function FinishingUp({
  isMonthly,
  selectedPlan,
  selectedAddOns,
  dispatch,
}) {
  const navigate = useNavigate();
  const plan = plans.find((option) => option.id === selectedPlan);
  const billingPeriod = isMonthly ? "mo" : "yr";
  const planPrice = plan
    ? isMonthly
      ? plan.monthlyPrice
      : plan.yearlyPrice
    : 0;
  const chosenAddOns = addOns.filter((addOn) =>
    selectedAddOns.includes(addOn.id),
  );
  const addOnTotal = chosenAddOns.reduce(
    (total, addOn) =>
      total + (isMonthly ? addOn.monthlyPrice : addOn.yearlyPrice),
    0,
  );
  const total = planPrice + addOnTotal;

  return (
    <div>
      <div className="heading">Finishing up</div>
      <p className="heading-p">
        Double-check everything looks OK before confirming
      </p>

      <div className="mt-5 rounded-lg bg-[#f8f9ff] px-4 py-4">
        <div className="flex items-center justify-between border-b border-gray-300 pb-3">
          <div>
            <p className="font-medium text-blue-950">
              {plan?.name ?? "No plan selected"} (
              {isMonthly ? "Monthly" : "Yearly"})
            </p>
            <button
              type="button"
              onClick={() => {
                navigate("/select-plan");
                dispatch({ type: "2", payload: "2" });
              }}
              className="text-sm text-gray-500 underline hover:text-[#473dff]"
            >
              Change
            </button>
          </div>
          <p className="font-bold text-blue-950">
            ${planPrice}/{billingPeriod}
          </p>
        </div>

        {chosenAddOns.length > 0 && (
          <div className="flex flex-col gap-3 pt-3">
            {chosenAddOns.map((addOn) => {
              const price = isMonthly ? addOn.monthlyPrice : addOn.yearlyPrice;

              return (
                <div
                  key={addOn.id}
                  className="flex items-center justify-between text-sm"
                >
                  <p className="text-gray-500">{addOn.name}</p>
                  <p className="text-blue-950">
                    +${price}/{billingPeriod}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-4 pt-5 text-sm">
        <p className="text-gray-500">
          Total (per {isMonthly ? "month" : "year"})
        </p>
        <p className="text-base font-bold text-[#473dff]">
          {isMonthly ? "+" : ""}${total}/{billingPeriod}
        </p>
      </div>
    </div>
  );
}
