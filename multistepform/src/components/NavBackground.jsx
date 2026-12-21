import sideBarMobile from "../assets/images/bg-sidebar-mobile.svg";
import sideBarDesktop from "../assets/images/bg-sidebar-desktop.svg";

export default function NavBackground() {
  return (
    <div>
      <span className="hidden md:block w-auto">
        <img src={sideBarDesktop} alt="Side Bar desktop image" />
      </span>
      <span className="md:hidden ">
        <img
          src={sideBarMobile}
          alt="Side bar mobile image"
          className="w-full"
        />
      </span>
    </div>
  );
}
