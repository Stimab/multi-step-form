import { useNavigate } from "react-router-dom";

export default function PageNav({ state, dispatch, selectedPlan }) {
  const navigate = useNavigate();

  function handlePage2() {
    if (!selectedPlan) return;

    navigate("/pick-add-ons");
    dispatch({ type: "3", payload: "3" });
  }

  function handlePage3() {
    navigate("/finishing-up");
    dispatch({ type: "4", payload: "4" });
  }

  function handlePage4() {
    navigate("/pick-add-ons");
    dispatch({ type: "3", payload: "3" });
  }

  function handleConfirm() {
    navigate("/thank-you");
    dispatch({ type: "5", payload: "5" });
  }

  return (
    <div>
      {state.page === "1" && (
        <button
          type="submit"
          form="personal-info-form"
          className="next-btn flex justify-self-end"
        >
          Next Step
        </button>
      )}

      {state.page === "2" && (
        <div className="flex justify-between items-center">
          <span
            onClick={() => {
              navigate("/");
              dispatch({ type: "1", payload: "1" });
            }}
            className="text-gray-500 cursor-pointer"
          >
            Go Back
          </span>
          <button
            onClick={handlePage2}
            className="next-btn"
            disabled={!selectedPlan}
          >
            Next Step
          </button>
        </div>
      )}

      {state.page === "3" && (
        <div className="flex justify-between items-center">
          <span
            onClick={() => {
              navigate("/select-plan");
              dispatch({ type: "2", payload: "2" });
            }}
            className="text-gray-500 cursor-pointer"
          >
            Go Back
          </span>
          <button onClick={handlePage3} className="next-btn">
            Next Step
          </button>
        </div>
      )}

      {state.page === "4" && (
        <div className="flex justify-between items-center">
          <span
            onClick={handlePage4}
            className="text-gray-500 cursor-pointer"
          >
            Go Back
          </span>
          <button onClick={handleConfirm} className="next-btn confirm-btn">
            Confirm
          </button>
        </div>
      )}
    </div>
  );
}
