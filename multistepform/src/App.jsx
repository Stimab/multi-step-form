import { BrowserRouter } from "react-router-dom";
import Container from "./components/Container";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-blue-50 h-screen w-full font-[Ubuntu] md:pt-6">
        <Container />
      </div>
    </BrowserRouter>
  );
}

export default App;
