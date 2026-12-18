import checkMark from "../assets/images/icon-checkmark.svg";

export default function PickAddOns({ isMonthly }) {
  return (
    <div>
      <div className="heading">Pick add-ons</div>
      <p className="heading-p">Add-ons help enhance your gaming experience</p>

      <div className="mt-5 flex flex-col gap-3">
        <div className="add-on-container">
          <span className=" cursor-pointer w-5 h-5 rounded-sm border border-gray-500">
            <img src={checkMark} alt="" className="hidden" />
          </span>
          <span className="ml-3">
            <p className="pick-p1">Online service</p>
            <p className="pick-p2">Access to multiplayer games</p>
          </span>
          <span>
            {isMonthly && <p className="add-price">+$1/mo</p>}

            {!isMonthly && <p className="add-price">+$10/yr</p>}
          </span>
        </div>

        {/* larger storage */}
        <div className="add-on-container">
          <span className=" cursor-pointer w-5 h-5 rounded-sm border border-gray-500">
            <img src={checkMark} alt="" className="hidden" />
          </span>
          <span className="ml-3">
            <p className="pick-p1">Larger storage</p>
            <p className="pick-p2">Extra 1TB of cloud save</p>
          </span>
          <span className="">
            {isMonthly && <p className="add-price">+$1/mo</p>}

            {!isMonthly && <p className="add-price">+$10/yr</p>}
          </span>
        </div>

        {/* customizable profile */}
        <div className="add-on-container">
          <span className=" cursor-pointer w-5 h-5 rounded-sm border border-gray-500">
            <img src={checkMark} alt="" className="hidden" />
          </span>
          <span className="ml-3">
            <p className="pick-p1">Customizable profile</p>
            <p className="pick-p2">Custom theme on your profile</p>
          </span>
          <span>
            {isMonthly && <p className="add-price">+$1/mo</p>}

            {!isMonthly && <p className="add-price">+$10/yr</p>}
          </span>
        </div>
      </div>
    </div>
  );
}
