import sideBarMobile from "../assets/images/bg-sidebar-mobile.svg";
import sideBarDesktop from "../assets/images/bg-sidebar-desktop.svg";

export default function NavBackground() {
  return (
    <div>
      <span className="hidden lg:block">
        <img src={sideBarDesktop} alt="Side Bar desktop image" />
      </span>
      <span className="lg:hidden">
        <img src={sideBarMobile} alt="Side bar mobile image" />
      </span>
    </div>
  );
}
