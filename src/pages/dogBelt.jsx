
import { useState } from "react";
import { FaPaw, FaShieldAlt, FaMoon, FaHeart } from "react-icons/fa";
import { GiDogBowl } from "react-icons/gi";

import belt1 from "../assets/reflectiveBelt.png";
import belt2 from "../assets/dog/belt2.png";
import belt3 from "../assets/dog/belt3.png";
import belt4 from "../assets/dog/belt4.png";
import Footer from "../components/Footer";

import "../css/dogBelt.css";

function DogBelt() {
    const price = 30;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(belt1);

    // Add your other belt images here when available
    const beltImages = [belt1, belt2, belt3, belt4];

    const totalAmount = price * quantity;

    const increaseQuantity = () => {
        setQuantity(quantity + 1);
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const handlePayment = () => {
        alert(
            `Thank you for supporting our dogs!\nQuantity: ${quantity}\nTotal Amount: ₹${totalAmount}`
        );
    };

    return (
        <div id="belt-page">

            {/* Product Section */}
            <section id="belt-container">

                {/* Image Gallery */}
                <div id="belt-gallery">

                    <div id="belt-main-image">
                        <img src={selectedImage} alt="Reflective dog belt" />
                    </div>

                    <div id="belt-thumbnails">
                        {beltImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Dog belt view ${index + 1}`}
                                onClick={() => setSelectedImage(image)}
                                className={
                                    selectedImage === image
                                        ? "selected-belt-image"
                                        : ""
                                }
                            />
                        ))}
                    </div>

                </div>

                {/* Product Details */}
                <div id="belt-details">

                    <p id="belt-category">
                        <FaPaw /> DOG CARE DONATION
                    </p>

                    <h1>Reflective Safety Belt for Dogs</h1>

                    <p id="belt-description">
                        Help protect our street dogs with reflective safety
                        belts. These belts make dogs more visible to
                        motorists and pedestrians, especially during
                        nighttime.
                    </p>

                    <h2 id="belt-price">₹{price} <span>/ piece</span></h2>

                    <div id="belt-features">

                        <div className="belt-feature">
                            <FaShieldAlt />
                            <p>Improves road safety</p>
                        </div>

                        <div className="belt-feature">
                            <FaMoon />
                            <p>Reflective at night</p>
                        </div>

                        <div className="belt-feature">
                            <FaHeart />
                            <p>Supports street dogs</p>
                        </div>

                    </div>

                    <div id="belt-about">
                        <h3>Why is this belt important?</h3>

                        <p>
                            Many street dogs roam around roads and
                            residential areas. During nighttime, poor
                            visibility increases the risk of accidents.
                            A reflective belt helps drivers notice them
                            from a distance, giving them a better chance
                            of staying safe.
                        </p>

                        <p>
                            Your small contribution can help provide
                            safety equipment to dogs in need.
                        </p>
                    </div>

                    {/* Quantity Selector */}
                    <div id="quantity-section">

                        <h3>Select Quantity</h3>

                        <div id="quantity-control">
                            <button onClick={decreaseQuantity}>−</button>

                            <span>{quantity}</span>

                            <button onClick={increaseQuantity}>+</button>
                        </div>

                    </div>

                    {/* Payment Details */}
                    <div id="belt-payment">

                        <div className="payment-row">
                            <span>Price per belt</span>
                            <span>₹{price}</span>
                        </div>

                        <div className="payment-row">
                            <span>Quantity</span>
                            <span>{quantity}</span>
                        </div>

                        <div className="payment-row total-row">
                            <span>Total Donation</span>
                            <span>₹{totalAmount}</span>
                        </div>

                        <button id="pay-button" onClick={handlePayment}>
                            <FaHeart /> Donate ₹{totalAmount}
                        </button>

                        <p id="payment-note">
                            Every contribution makes a difference!
                        </p>

                    </div>

                </div>

            </section>

            {/* Additional Information */}
            <section id="belt-impact">

                <h2>Your Small Help Makes a Big Difference</h2>

                <p>
                    Together, we can make roads safer for our
                    four-legged friends.
                </p>

                <div id="belt-impact-card">
                    <FaPaw />
                    <h3>One Belt, One Safer Life</h3>
                    <p>
                        Help us provide reflective belts to street dogs
                        and make them more visible at night.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default DogBelt;
