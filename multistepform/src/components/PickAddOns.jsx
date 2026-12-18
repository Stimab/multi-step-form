import { useState } from "react";
import checkMark from "../assets/images/icon-checkmark.svg";

const addOns = [
  {
    id: "online-service",
    name: "Online service",
    description: "Access to multiplayer games",
    monthlyPrice: 1,
    yearlyPrice: 10,
  },
  {
    id: "larger-storage",
    name: "Larger storage",
    description: "Extra 1TB of cloud save",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
  {
    id: "customizable-profile",
    name: "Customizable profile",
    description: "Custom theme on your profile",
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
];

export default function PickAddOns({ isMonthly }) {
  const [selectedAddOns, setSelectedAddOns] = useState([
    "online-service",
    "larger-storage",
  ]);

  function toggleAddOn(id) {
    setSelectedAddOns((selected) =>
      selected.includes(id)
        ? selected.filter((selectedId) => selectedId !== id)
        : [...selected, id],
    );
  }

  return (
    <div>
      <div className="heading">Pick add-ons</div>
      <p className="heading-p">
        Add-ons help enhance your gaming experience.
      </p>

      <div className="mt-5 flex flex-col gap-3">
        {addOns.map((addOn) => {
          const isSelected = selectedAddOns.includes(addOn.id);
          const price = isMonthly ? addOn.monthlyPrice : addOn.yearlyPrice;

          return (
            <button
              key={addOn.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => toggleAddOn(addOn.id)}
              className={`add-on-container text-left ${
                isSelected ? "selected-add-on" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border ${
                  isSelected
                    ? "selected-checkbox"
                    : "border-gray-300 bg-white"
                }`}
              >
                {isSelected && <img src={checkMark} alt="" />}
              </span>
              <span className="ml-3 min-w-0 flex-1">
                <span className="pick-p1 block">{addOn.name}</span>
                <span className="pick-p2 block">{addOn.description}</span>
              </span>
              <span className="add-price shrink-0">
                +${price}/{isMonthly ? "mo" : "yr"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
