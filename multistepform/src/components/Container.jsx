import Contents from "./Contents";
import NavBar from "./NavBar";
import PageNav from "./PageNav";
import { useState } from "react";

export default function Container() {
  const [isMonthly, setIsMonthly] = useState(true);
  const [page, setPage] = useState("1");
  return (
    <div className="relative h-screen ">
      <div>
        <NavBar page={page} />
      </div>
      <div className="absolute top-24.5 left-1/2 -translate-x-1/2 w-[92%] max-h-[calc(100vh-12.625rem)] overflow-y-auto px-6.5 pt-6 pb-8 rounded-lg bg-white">
        <Contents
          isMonthly={isMonthly}
          setIsMonthly={setIsMonthly}
          setPage={setPage}
        />
      </div>
      <div className="absolute bottom-0 bg-white w-full py-6 px-4 flex justify-end">
        <PageNav />
      </div>
    </div>
  );
}
