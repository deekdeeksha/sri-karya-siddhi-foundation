
import { FaHome, FaInfoCircle, FaUser } from "react-icons/fa";
import "./NavBar.css";
import logo from "../assets/logo.jpeg";

function NavBar() {
    return (
        <nav id="nav">

            <img
                id="logo"
                src={logo}
                alt="Sri Karya Siddhi Foundation Logo"
            />

            <h2 id="name">
                Sri Karya Siddhi Foundation
            </h2>

            <div id="sections">

                <a href="#home-page" className="sect active">
                    <FaHome /> Home
                </a>

                <a href="#about-section" className="sect">
                    <FaInfoCircle /> About Us
                </a>

            </div>

            <button id="login">
                <FaUser />
                Login
            </button>

        </nav>
    );
}

export default NavBar;
