
import NavBar from "../components/NavBar.jsx";
import mainimage from "../assets/homePage.jpeg";
import Category from "../components/Category.jsx";

import { FaPaw, FaCat, FaDog } from "react-icons/fa";
import { GiCow } from "react-icons/gi";

import "../css/Home.css";

import cat from "../assets/cat.jpeg";
import dog from "../assets/strayDogs.jpeg";
import cow from "../assets/strayCows.jpeg";

import About from "../components/About.jsx";
import Footer from "../components/Footer.jsx";

function HomePage() {
    return (
        <div id="home-page">
            <NavBar />

            {/* Hero Section */}
            <div id="image-div">
                <img id="mainImage" src={mainimage} alt="Animals together" />

                <button id="partOfMission">
                    Be a Part of Our Mission →
                </button>
            </div>

            {/* Animal Categories */}
            <div id="sections-box">

                <Category
                    image={dog}
                    icon={<FaPaw size={35} />}
                    animal="Dogs"
                    bgc="#0B2D52"
                    iconColor="#F4B942"
                    subtitleColor="#FFFFFF"
                    headingColor="#FFFFFF"
                    btn="#F4B942"
                    path={"/dogDonation"}
                    btnTextColor="#0B2D52"
                    descp="Help & Support"
                    
                />

                <Category
                    image={cat}
                    icon={<FaCat size={35} />}
                    animal="Cats"
                    bgc="#0B2D52"
                    iconColor="#F4B942"
                    subtitleColor="#FFFFFF"
                    headingColor="#FFFFFF"
                    btn="#F4B942"
                    btnTextColor="#0B2D52"
                    descp="Help & Support"
                />

                <Category
                    image={cow}
                    icon={<GiCow  size={55} />}
                    animal="Cows"
                    bgc="#0B2D52"
                    iconColor="#F4B942"
                    subtitleColor="#FFFFFF"
                    headingColor="#FFFFFF"
                    btn="#F4B942"
                    btnTextColor="#0B2D52"
                    descp="Help & Support"
                    path={"/cowDonation"}
                />

            </div>

            {/* About Us */}
            <About />

            {/* Footer */}
            <Footer />
        </div>
    );
}

export default HomePage;
