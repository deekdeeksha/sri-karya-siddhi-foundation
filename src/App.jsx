import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/Home";
import Dog from "./pages/dogDonation";
import Belt from "./pages/dogBelt";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dogDonation" element={<Dog />} />
                <Route path="/dogBelt" element={<Belt/>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;