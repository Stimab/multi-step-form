import Contents from "./Contents";
import NavBar from "./NavBar";

export default function Container() {
  return (
    <div className="relative bg-blue-300 ">
      <div>
        <NavBar />
      </div>
      <div className="absolute top-30 left-1/2 -translate-x-1/2 w-[93%] px-4.5 pt-7 rounded-lg bg-white">
        <Contents />
      </div>
    </div>
  );
}
