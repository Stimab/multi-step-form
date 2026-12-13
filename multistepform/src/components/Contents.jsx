import { BrowserRouter, Routes, Route } from "react-router-dom";
import PersonalInfo from "./PersonalInfo";

export default function Contents() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PersonalInfo />} />
      </Routes>
    </BrowserRouter>
  );
}
