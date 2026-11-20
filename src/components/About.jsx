
import "./About.css";
import aboutImage from "../assets/AboutImage.png";
import { FaPaw } from "react-icons/fa";

function About() {
    return (
        <section id="about-section">

            <div id="about-image-box">
                <FaPaw id="about-paw" />
                <img src={aboutImage} alt="Helping an animal" />
            </div>

            <div id="about-content">
                <div id="about-line"></div>

                <h1>About Us</h1>

                <p>
                    Sri Karya Siddhi Foundation is a non-profit
                    organization working towards the welfare of
                    stray and abandoned animals. Our mission is
                    to provide food, medical care and a safe
                    haven for animals in need.
                </p>

                <button id="knowMore">
                    Know More →
                </button>
            </div>

        </section>
    );
}

export default About;
