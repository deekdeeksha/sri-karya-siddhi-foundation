
import { useState } from "react";
import {FaShieldAlt, FaMoon, FaHeart } from "react-icons/fa";
import { GiCow } from "react-icons/gi";

import belt1 from "../assets/cow/cowBelt.png";
import belt2 from "../assets/cow/cowbelt2.png";
import belt3 from "../assets/cow/cowbelt3.png";
import belt4 from "../assets/cow/cowbelt4.png";
import Footer from "../components/Footer";

import "../css/cowBelt.css";

function CowBelt() {
    const price = 100;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(belt1);

    // Add your other cow belt images here when available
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
            `Thank you for supporting our cows!\nQuantity: ${quantity}\nTotal Amount: ₹${totalAmount}`
        );
    };

    return (
        <div id="belt-page">

            {/* Product Section */}
            <section id="belt-container">

                {/* Image Gallery */}
                <div id="belt-gallery">

                    <div id="belt-main-image">
                        <img src={selectedImage} alt="Reflective cow neck belt" />
                    </div>

                    <div id="belt-thumbnails">
                        {beltImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Cow belt view ${index + 1}`}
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
                        <GiCow /> COW CARE DONATION
                    </p>

                    <h1>Reflective Safety Neck Belt for Cows</h1>

                    <p id="belt-description">
                        Help protect stray cows with reflective safety
                        neck belts. These belts make cows more visible to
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
                            <p>Supports stray cows</p>
                        </div>

                    </div>

                    <div id="belt-about">
                        <h3>Why is this belt important?</h3>

                        <p>
                            Many stray cows roam around roads and
                            residential areas. During nighttime, poor
                            visibility increases the risk of road
                            accidents. A reflective neck belt helps
                            drivers notice cows from a distance,
                            giving them a better chance of staying safe.
                        </p>

                        <p>
                            Your small contribution can help provide
                            reflective safety belts to stray cows
                            and protect them from road accidents.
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
                        <GiCow color="black"  size={50} />
                    <h3>One Belt, One Safer Life</h3>
                    <p>
                        Help us provide reflective neck belts to
                        stray cows and make them more visible
                        to drivers at night.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default CowBelt;
