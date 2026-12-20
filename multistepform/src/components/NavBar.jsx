import NavBackground from "./NavBackground";
import { useNavigate } from "react-router-dom";

export default function NavBar({ state, dispatch }) {
  const navigate = useNavigate();
  return (
    <nav>
      <div className="relative">
        <NavBackground />
      </div>

      <div className="absolute top-9 left-1/2 -translate-x-1/2 flex gap-4">
        <span
          onClick={() => {
            navigate("/");
            dispatch({ type: "1", payload: "1" });
          }}
          className={state.page === "1" ? "active-nav-num" : "navNum"}
        >
          1
        </span>
        <span
          onClick={() => {
            navigate("/select-plan");
            dispatch({ type: "2", payload: "2" });
          }}
          className={state.page === "2" ? "active-nav-num" : "navNum"}
        >
          2
        </span>
        <span
          onClick={() => {
            navigate("/pick-add-ons");
            dispatch({ type: "3", payload: "3" });
          }}
          className={state.page === "3" ? "active-nav-num" : "navNum"}
        >
          3
        </span>
        <span
          onClick={() => {
            navigate("/finishing-up");
            dispatch({ type: "4", payload: "4" });
          }}
          className={state.page === "4" ? "active-nav-num" : "navNum"}
        >
          4
        </span>
      </div>
    </nav>
  );
}
