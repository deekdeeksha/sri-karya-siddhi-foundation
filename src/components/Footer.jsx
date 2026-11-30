
import "./Footer.css";
import logo from "../assets/logo.jpeg";

import {
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaFacebook,
    FaInstagram,
    FaYoutube
} from "react-icons/fa";

function Footer() {
    return (
        <footer id="footer">

            <div id="footer-main">

                {/* Foundation Logo */}
                <div id="footer-brand">
                    <img src={logo} alt="Foundation Logo" />
                    <h2>
                        Sri Karya Siddhi
                        <br />
                        Foundation
                    </h2>
                </div>

                {/* Contact Information */}
                <div id="footer-contact">

                    <p>
                        <FaPhone />
                        +91 8088752448
                    </p>

                    <p>
                        <FaEnvelope />
                        srikaryasiddhifoundation@gmail.com
                    </p>

                    <p>
                        <FaMapMarkerAlt />
                        Bengaluru, Karnataka
                    </p>

                </div>

                {/* Social Media */}
                <div id="footer-social">
                    <h3>Follow Us</h3>

                    <div id="social-icons">
                        <a href="https://www.facebook.com/share/1DTfPc3KWo/?mibextid=wwXIfr" target="_blank"><FaFacebook /></a>
                        <a href="https://www.instagram.com/srikaryasiddhifoundation/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                        <a href="#"><FaYoutube /></a>
                    </div>
                </div>

            </div>

            <div id="footer-bottom">
                <p>
                    © 2026 Sri Karya Siddhi Foundation.
                    All Rights Reserved.
                </p>

                <p>
                    Together for a Kinder World ❤️
                </p>
            </div>

        </footer>
    );
}

export default Footer;
