import NavBackground from "./NavBackground";
import { useNavigate } from "react-router-dom";

export default function NavBar({ page }) {
  const navigate = useNavigate();
  return (
    <nav>
      <div className="relative">
        <NavBackground />
      </div>

      <div className="absolute top-9 left-1/2 -translate-x-1/2 flex gap-4">
        <span
          onClick={() => navigate("/")}
          className={`navNum ${page === "1" ? replace("navNum", "active-nav-num") : "navNum"}`}
        >
          1
        </span>
        <span onClick={() => navigate("/select-plan")} className="navNum">
          2
        </span>
        <span className="navNum">3</span>
        <span className="navNum">4</span>
      </div>
    </nav>
  );
}
