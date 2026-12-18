import checkMark from "../assets/images/icon-checkmark.svg";

export default function PickAddOns({ isMonthly }) {
  return (
    <div>
      <div className="heading">Pick add-ons</div>
      <p className="heading-p">Add-ons help enhance your gaming experience</p>

      <div className="mt-5">
        <div className="add-on-container">
          <span className=" cursor-pointer w-5 h-5 rounded-sm border border-gray-500">
            <img src={checkMark} alt="" className="hidden" />
          </span>
          <span>
            <p className="pick-p1">Online service</p>
            <p className="pick-p2">Access to multiplayer games</p>
          </span>
          <span>
            {isMonthly && (
              <p className="text-[#381c9bf8] text-[14px]">+$1/mo</p>
            )}

            {!isMonthly && (
              <p className="text-[#381c9bf8] text-[14px]">+$10/yr</p>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
