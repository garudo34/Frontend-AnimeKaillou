import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AnimePage from "./pages/AnimePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/anime/:slug" element={<AnimePage />} />
    </Routes>
  );
}

export default App;
