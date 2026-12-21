import NavBackground from "./NavBackground";
import { useNavigate } from "react-router-dom";

export default function NavBar({ state, dispatch }) {
  const navigate = useNavigate();
  return (
    <nav className="relative">
      <div>
        <NavBackground />
      </div>

      <div className="absolute top-9 md:top-10 left-1/2 md:left-1/2 -translate-x-1/2 md:-translate-x-3/4 flex md:flex-col gap-4 md:gap-7">
        <div className="flex gap-3">
          <span
            onClick={() => {
              navigate("/");
              dispatch({ type: "1", payload: "1" });
            }}
            className={state.page === "1" ? "active-nav-num" : "navNum"}
          >
            1
          </span>
          <span className="hidden md:block -mt-0.5">
            <p className="nav-p1">STEP 1</p>
            <p className="nav-p2">YOUR INFO</p>
          </span>
        </div>

        <div className="flex gap-3">
          <span
            onClick={() => {
              navigate("/select-plan");
              dispatch({ type: "2", payload: "2" });
            }}
            className={state.page === "2" ? "active-nav-num" : "navNum"}
          >
            2
          </span>
          <span className="hidden md:block -mt-0.5">
            <p className="nav-p1">STEP 2</p>
            <p className="nav-p2">SELECT PLAN</p>
          </span>
        </div>

        <div className="flex gap-3">
          <span
            onClick={() => {
              navigate("/pick-add-ons");
              dispatch({ type: "3", payload: "3" });
            }}
            className={state.page === "3" ? "active-nav-num" : "navNum"}
          >
            3
          </span>
          <span className="hidden md:block -mt-0.5">
            <p className="nav-p1">STEP 3</p>
            <p className="nav-p2">ADD-ONS</p>
          </span>
        </div>

        <div className="flex gap-3">
          <span
            onClick={() => {
              navigate("/finishing-up");
              dispatch({ type: "4", payload: "4" });
            }}
            className={state.page === "4" ? "active-nav-num" : "navNum"}
          >
            4
          </span>
          <span className="hidden md:block -mt-0.5">
            <p className="nav-p1">STEP 4</p>
            <p className="nav-p2">SUMMARY</p>
          </span>
        </div>
      </div>
    </nav>
  );
}
