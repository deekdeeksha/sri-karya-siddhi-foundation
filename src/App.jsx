import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/Home";
import Dog from "./pages/dogDonation";
import Belt from "./pages/dogBelt";
import Food from "./pages/dogFood";
import Bowl from "./pages/dogBowl";
import Med from "./pages/dogMed";
import Bed from "./pages/dogBed";
import Cow from "./pages/cowDonation";
import CBelt from "./pages/cowBelt";
import CFood from "./pages/cowFood";
import Feeder from "./pages/cowFeeder";
import Service from "./pages/cowService";
import CMed from "./pages/cowMed";
import AdminLogin from "./pages/adminLogin";        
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
                <Route path="/cowDonation" element={<Cow />} />
                <Route path="/cowBelt" element={<CBelt/>} />
                <Route path="/cowFood" element={<CFood/>} />
                <Route path="/cowFeeder" element={<Feeder/>} />
                <Route path="/cowService" element={<Service/>} />
                <Route path="/cowMed" element={<CMed/>} />   
                <Route path="/adminLogin" element={<AdminLogin/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;