export default function PageNav({ state }) {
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
          <span className="text-gray-500 cursor-pointer">Go Back</span>
          <button className="next-btn">Next Step</button>
        </div>
      )}
    </div>
  );
}
