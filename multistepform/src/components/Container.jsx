import Contents from "./Contents";
import NavBar from "./NavBar";

export default function Container() {
  return (
    <div>
      <div>
        <NavBar />
      </div>
      <div>
        <Contents />
      </div>
    </div>
  );
}
