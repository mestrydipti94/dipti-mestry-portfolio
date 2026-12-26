import { Routes, Route } from "react-router-dom";
import Preloader from "./components/Preloader";

import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";

const App = () => {
  return (
    <>
                  <Preloader />
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/project/:projectId" element={<ProjectDetails />} />
    </Routes>
    </>
  )
}

export default App