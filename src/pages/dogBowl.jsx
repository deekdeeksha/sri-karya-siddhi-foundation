
import { useState } from "react";
import { FaPaw, FaShieldAlt, FaMoon, FaHeart } from "react-icons/fa";
import { GiDogBowl } from "react-icons/gi";

import bowl1 from "../assets/dog/bowl1.png";
import bowl2 from "../assets/dog/bowl2.png";
import bowl3 from "../assets/dog/bowl3.png";

import Footer from "../components/Footer";

import "../css/dogBowl.css";

function DogBowl() {
    const price = 100;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(bowl1);

    // Add your other bowl images here when available
    const bowlImages = [bowl1, bowl2, bowl3];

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
        <div id="bowl-page">

            {/* Product Section */}
            <section id="bowl-container">

                {/* Image Gallery */}
                <div id="bowl-gallery">

                    <div id="bowl-main-image">
                        <img src={selectedImage} alt="Dog feeding bowl" />
                    </div>

                    <div id="bowl-thumbnails">
                        {bowlImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Dog bowl view ${index + 1}`}
                                onClick={() => setSelectedImage(image)}
                                className={
                                    selectedImage === image
                                        ? "selected-bowl-image"
                                        : ""
                                }
                            />
                        ))}
                    </div>

                </div>

                {/* Product Details */}
                <div id="bowl-details">

                    <p id="bowl-category">
                        <FaPaw /> DOG CARE DONATION
                    </p>

                    <h1>Food and Water Bowls for Street Dogs</h1>

                    <p id="bowl-description">
                        Help street dogs by providing clean and durable
                        food and water bowls. These bowls make it easier
                        to provide regular meals and fresh drinking water
                        to homeless dogs.
                    </p>

                    <h2 id="bowl-price">₹{price} <span>/ piece</span></h2>

                    <div id="bowl-features">

                        <div className="bowl-feature">
                            <FaShieldAlt />
                            <p>Durable and safe material</p>
                        </div>

                        <div className="bowl-feature">
                            <FaMoon />
                            <p>Suitable for food and water</p>
                        </div>

                        <div className="bowl-feature">
                            <FaHeart />
                            <p>Supports street dog care</p>
                        </div>

                    </div>

                    <div id="bowl-about">
                        <h3>Why are dog bowls important?</h3>

                        <p>
                           Many street dogs struggle to find clean
                            drinking water and proper food. Providing
                            separate food and water bowls helps maintain
                            cleanliness and makes feeding easier.  
                        </p>

                        <p>
                            Durable bowls can be reused every day.
                            Your small contribution helps animal
                            caregivers provide food and fresh water
                            to street dogs in need.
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
                    <div id="bowl-payment">

                        <div className="payment-row">
                            <span>Price per bowl</span>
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
            <section id="bowl-impact">

                <h2>Your Small Help Makes a Big Difference</h2>

                <p>
                   Together, we can provide clean food and water
                    to our four-legged friends.
                </p>

                <div id="bowl-impact-card">
                    <FaPaw />
                    <h3>One Bowl, Better Care</h3>
                    <p>
                        Help us provide food and water bowls to street
                        dogs and support their daily needs.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default DogBowl;
