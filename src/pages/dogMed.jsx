
import { useState } from "react";
import { FaPaw, FaShieldAlt, FaMoon, FaHeart } from "react-icons/fa";
import { GiDogBowl } from "react-icons/gi";

import Med1 from "../assets/dog/med1.png";
import Med2 from "../assets/dog/med2.png";
import Med3 from "../assets/dog/med3.png";
import Med4 from "../assets/dog/med4.png";
import Med5 from "../assets/dog/med5.png";
import Footer from "../components/Footer";

import "../css/dogMed.css";

function DogMed() {
    const price = 150;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(Med1);

    // Add your other medical images here when available
    const medImages = [Med1, Med2, Med3, Med4, Med5];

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
        <div id="Med-page">

            {/* Product Section */}
            <section id="Med-container">

                {/* Image Gallery */}
                <div id="Med-gallery">

                    <div id="Med-main-image">
                        <img src={selectedImage} alt="Dog medical care supplies" />
                    </div>

                    <div id="Med-thumbnails">
                        {medImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Dog medical supplies view ${index + 1}`}
                                onClick={() => setSelectedImage(image)}
                                className={
                                    selectedImage === image
                                        ? "selected-Med-image"
                                        : ""
                                }
                            />
                        ))}
                    </div>

                </div>

                {/* Product Details */}
                <div id="Med-details">

                    <p id="Med-category">
                        <FaPaw /> DOG CARE DONATION
                    </p>

                    <h1>Medical Care Kit for Street Dogs</h1>

                    <p id="Med-description">
                        Help street dogs receive the medical attention
                        they need. Your donation supports essential
                        first-aid supplies and basic healthcare
                        materials for injured and sick dogs.
                    </p>

                    <h2 id="Med-price">₹{price} <span>/ kit</span></h2>

                    <div id="Med-features">

                        <div className="Med-feature">
                            <FaShieldAlt />
                            <p>Supports basic healthcare</p>
                        </div>

                        <div className="Med-feature">
                            <FaMoon />
                            <p>Essential first-aid supplies</p>
                        </div>

                        <div className="Med-feature">
                            <FaHeart />
                            <p>Helps injured street dogs</p>
                        </div>

                    </div>

                    <div id="Med-about">
                        <h3>Why is medical care important?</h3>

                        <p>
                              Street dogs often suffer from injuries,
                            infections and various health problems.
                            Without proper medical attention, even
                            minor injuries can become serious.
                            Timely veterinary care helps protect
                            their health and well-being.
                        </p>
                            
                        <p>
                           Your contribution helps provide essential
                            first-aid materials and supports veterinary
                            treatment for dogs in need. Medicines should
                            always be administered under veterinary
                            guidance.  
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
                    <div id="Med-payment">

                        <div className="payment-row">
                            <span>Price per medical kit</span>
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
            <section id="Med-impact">

                <h2>Your Small Help Makes a Big Difference</h2>

                <p>
                   Together, we can give injured street dogs
                    a healthier and safer life
                </p>

                <div id="Med-impact-card">
                    <FaPaw />
                    <h3>One Kit, One Step Towards Recovery</h3>
                    <p>
                        Help us provide essential medical supplies
                        and veterinary support to street dogs
                        who need care and attention.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default DogMed;
