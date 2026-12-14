import Contents from "./Contents";
import NavBar from "./NavBar";
import PageNav from "./PageNav";

export default function Container() {
  return (
    <div className="relative h-screen ">
      <div>
        <NavBar />
      </div>
      <div className="absolute top-24.5 left-1/2 -translate-x-1/2 w-[92%] px-6.5 pt-6 pb-8 rounded-lg bg-white">
        <Contents />
      </div>
      <div className="absolute bottom-0 bg-white w-full py-6 px-4 flex justify-end">
        <PageNav />
      </div>
    </div>
  );
}
