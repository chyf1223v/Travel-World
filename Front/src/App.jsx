import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./comp/Navbar";
import Home from "./comp/Home";
import Footer from "./comp/Footer";
import Adminpanel from "./comp/Adminpanel";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/adminpanel" element={<Adminpanel />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
