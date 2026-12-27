import { useState } from "react";
import { FaPaw, FaHeart, FaBriefcaseMedical, FaStethoscope } from "react-icons/fa";
import { GiCow } from "react-icons/gi";

import med1 from "../assets/cow/cowMed.png";
import med2 from "../assets/cow/cowMed2.png";
import med3 from "../assets/cow/cowMed3.png";
import med4 from "../assets/cow/cowMed4.png";
import Footer from "../components/Footer";

import "../css/cowMed.css";

function CowMed() {
    const price = 180;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(med1);

    // Add your other cow medicine images here when available
    const foodImages = [med1, med2, med3, med4];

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
        <div id="Med-page">

            {/* Product Section */}
            <section id="Med-container">

                {/* Image Gallery */}
                <div id="Med-gallery">

                    <div id="Med-main-image">
                        <img src={selectedImage} alt="Veterinary medicines for cows" />
                    </div>

                    <div id="Med-thumbnails">
                        {foodImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Cow medicine view ${index + 1}`}
                                onClick={() => setSelectedImage(image)}
                                className={
                                    selectedImage === image
                                        ? "selected-food-image"
                                        : ""
                                }
                            />
                        ))}
                    </div>

                </div>

                {/* Product Details */}
                <div id="Med-details">

                    <p id="Med-category">
                        <GiCow /> COW HEALTHCARE DONATION
                    </p>

                    <h1>Veterinary Medicines & Healthcare</h1>

                    <p id="Med-description">
                        Help protect stray cows by providing essential
                        veterinary medicines and healthcare support.
                        Your contribution helps provide basic medical
                        supplies, first-aid materials, wound care and
                        necessary treatment for injured and sick cows.
                    </p>

                    <h2 id="Med-price">₹{price} <span>/ pack</span></h2>

                    <div id="Med-features">

                        <div className="Med-feature">
                            <FaBriefcaseMedical />
                            <p>Essential veterinary medicines</p>
                        </div>

                        <div className="Med-feature">
                            <FaStethoscope />
                            <p>Medical care and treatment</p>
                        </div>

                        <div className="Med-feature">
                            <FaHeart />
                            <p>Supports healthy cows</p>
                        </div>

                    </div>

                    <div id="Med-about">
                        <h3>Why is veterinary healthcare important?</h3>

                        <p>
                            Many stray cows suffer from injuries,
                            infections and other health problems.
                            Without proper medical attention, these
                            conditions can become serious. Veterinary
                            medicines and timely treatment help reduce
                            their suffering and improve their health.
                        </p>

                        <p>
                            Your contribution helps provide essential
                            medicines, first aid and veterinary care
                            to cows in need, giving them a healthier
                            and safer life.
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
                    Together, we can provide medical support
                    and a healthier life for stray cows.
                </p>

                <div id="Med-impact-card">
                    <GiCow color="black"  size={50} />
                    <h3>One Medical Kit, Better Cow Health</h3>
                    <p>
                        Help us provide essential veterinary
                        medicines and treatment to sick and
                        injured stray cows.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default CowMed;
