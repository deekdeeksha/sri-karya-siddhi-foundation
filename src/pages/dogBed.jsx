
import { useState } from "react";
import { FaPaw, FaShieldAlt, FaMoon, FaHeart } from "react-icons/fa";
import { GiDogBowl } from "react-icons/gi";


import belt1 from "../assets/reflectiveBelt.png";
import belt2 from "../assets/dog/belt2.png";
import belt3 from "../assets/dog/belt3.png";
import belt4 from "../assets/dog/belt4.png";
import Footer from "../components/Footer";

import "../css/dogBed.css";

function DogBed() {
    const price = 100;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(bed1);

    // Add your other bed images here when available
    const bedImages = [bed1, bed2, bed3, bed4];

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
        <div id="bed-page">

            {/* Product Section */}
            <section id="bed-container">

                {/* Image Gallery */}
                <div id="bed-gallery">

                    <div id="bed-main-image">
                        <img src={selectedImage} alt="Reflective dog belt" />
                    </div>

                    <div id="bed-thumbnails">
                        {bedImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Dog bed and blanket view ${index + 1}`}
                                onClick={() => setSelectedImage(image)}
                                className={
                                    selectedImage === image
                                        ? "selected-bed-image"
                                        : ""
                                }
                            />
                        ))}
                    </div>

                </div>

                {/* Product Details */}
                <div id="bed-details">

                    <p id="bed-category">
                        <FaPaw /> DOG CARE DONATION
                    </p>

                    <h1>Comfortable Beds and Warm Blankets for Dogs</h1>

                    <p id="bed-description">
                       Help street dogs by providing soft beds and
                        warm blankets. These essential items offer
                        comfort and protection from cold weather,
                        rain and uncomfortable sleeping surfaces.
                    </p>

                    <h2 id="bed-price">₹{price} <span>/ piece</span></h2>

                    <div id="bed-features">

                        <div className="bed-feature">
                            <FaShieldAlt />
                            <p>Comfortable resting space</p>
                        </div>

                        <div className="bed-feature">
                            <FaMoon />
                            <p>Provides warmth during cold nights</p>
                        </div>

                        <div className="bed-feature">
                            <FaHeart />
                            <p>Supports street dog welfare</p>
                        </div>

                    </div>

                    <div id="bed-about">
                        <h3>Why are beds and blankets important?</h3>

                        <p>
                         Street dogs often sleep on roadsides,
                            pavements and other hard surfaces.
                            During cold and rainy weather, they
                            struggle to find a warm and comfortable
                            place to rest.  
                        </p>

                        <p>
                            Providing soft beds and warm blankets
                            helps protect them from cold surfaces
                            and improves their comfort. Your small
                            contribution can give homeless dogs
                            a safer and warmer resting place.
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
                    <div id="bed-payment">

                        <div className="payment-row">
                            <span>Price per bed/blanket</span>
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
            <section id="bed-impact">

                <h2>Your Small Help Makes a Big Difference</h2>

                <p>
                     Together, we can provide warmth and comfort
                    to our four-legged friends. 
                </p>

                <div id="bed-impact-card">
                    <FaPaw />
                    <h3>One Bed, One Comfortable Life</h3>
                    <p>
                       Help us provide warm blankets and comfortable
                        resting places to street dogs and make
                        their lives better. 
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default DogBed;
