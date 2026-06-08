import { BrowserRouter, Routes } from "react-router-dom";
import { AllROutes } from "./router/all-routes";
function App() {
  console.log(AllROutes);
  return (
    <div>
      <BrowserRouter>
        <AllROutes />
      </BrowserRouter>
    </div>
  );
}

export default App;
