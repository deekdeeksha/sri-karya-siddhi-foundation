import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/Home";
import Dog from "./pages/dogDonation";
import Belt from "./pages/dogBelt";
import Food from "./pages/dogFood";
import Bowl from "./pages/dogBowl";
import Med from "./pages/dogMed";
import Bed from "./pages/dogBed";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dogDonation" element={<Dog />} />
                <Route path="/dogBelt" element={<Belt/>} />
                <Route path="/dogFood" element={<Food/>} />
                <Route path="/dogBowl" element={<Bowl/>} />
                <Route path="/dogMed" element={<Med/>} />
                <Route path="/dogBed" element={<Bed/>} />
                
            </Routes>
        </BrowserRouter>
    );
}

export default App;