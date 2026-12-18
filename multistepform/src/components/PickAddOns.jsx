import checkMark from "../assets/images/icon-checkmark.svg";

export default function PickAddOns() {
  return (
    <div>
      <div className="heading">Pick add-ons</div>
      <p className="heading-p">Add-ons help enhance your gaming experience</p>

      <div className="mt-5">
        <div className="flex gap-2">
          <span className="bg-blue-600 cursor-pointer ">
            <img src={checkMark} alt="" />
          </span>
          <span>
            <p>Online service</p>
            <p>Access to multiplayer games</p>
          </span>
          <span>
            <p>+$1/mo</p>
            <p>+$10/yr</p>
          </span>
        </div>
      </div>
    </div>
  );
}
