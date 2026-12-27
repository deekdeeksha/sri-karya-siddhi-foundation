
import { useState } from "react";
import { FaAmbulance, FaHeart, FaShieldAlt } from "react-icons/fa";
import { GiCow } from "react-icons/gi";

import EMG1 from "../assets/cow/cowEmg.png";
import EMG2 from "../assets/cow/cowEmg2.png";
import EMG3 from "../assets/cow/cowEmg3.png";
import EMG4 from "../assets/cow/cowEmg4.png";
import Footer from "../components/Footer";

import "../css/cowService.css";

function CowService() {
    const price = 450;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(EMG1);

    // Add your other cow food images here when available
    const foodImages = [EMG1, EMG2, EMG3, EMG4];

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
        <div id="rescue-page">

            {/* Product Section */}
            <section id="rescue-container">

                {/* Image Gallery */}
                <div id="rescue-gallery">

                    <div id="rescue-main-image">
                        <img src={selectedImage} alt="Emergency cow rescue and transportation" />
                    </div>

                    <div id="rescue-thumbnails">
                        {foodImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Cow rescue view ${index + 1}`}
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
                <div id="rescue-details">

                    <p id="rescue-category">
                        <GiCow /> COW RESCUE DONATION
                    </p>

                    <h1>Emergency Rescue & Transportation for Cows</h1>

                    <p id="rescue-description">
                        Help injured, sick and abandoned stray cows
                        receive immediate assistance. Your contribution
                        supports emergency rescue services and safe
                        transportation of cows to veterinary hospitals
                        and animal care centres.
                    </p>

                    <h2 id="rescue-price">₹{price} <span>/ service</span></h2>

                    <div id="rescue-features">

                        <div className="rescue-feature">
                            <FaAmbulance />
                            <p>Emergency rescue support</p>
                        </div>

                        <div className="rescue-feature">
                            <FaShieldAlt />
                            <p>Safe transportation</p>
                        </div>

                        <div className="rescue-feature">
                            <FaHeart />
                            <p>Supports injured cows</p>
                        </div>

                    </div>

                    <div id="rescue-about">
                        <h3>Why is emergency rescue important?</h3>

                        <p>
                            Many stray cows suffer from road accidents,
                            injuries, illness and abandonment. Without
                            timely assistance, their condition may
                            become worse. Emergency rescue and
                            transportation help move injured and sick
                            cows to safe locations where they can
                            receive proper veterinary attention.
                        </p>

                        <p>
                            Your small contribution can help arrange
                            rescue assistance, transportation and
                            timely care for cows in need.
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
                    <div id="rescue-payment">

                        <div className="payment-row">
                            <span>Price per service</span>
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
            <section id="rescue-impact">

                <h2>Your Small Help Makes a Big Difference</h2>

                <p>
                    Together, we can rescue injured cows
                    and provide them with a safer life.
                </p>

                <div id="rescue-impact-card">
                    <GiCow color="black"  size={50} />
                    <h3>One Rescue, One Life Saved</h3>
                    <p>
                        Help us rescue injured and abandoned
                        cows and transport them safely to
                        veterinary hospitals and animal care centres.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default CowService;
