import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./index";
import Contact from "./contact";
import Help from "./help";

const App =()=>{
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
        <Route path="/index" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<Help />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;