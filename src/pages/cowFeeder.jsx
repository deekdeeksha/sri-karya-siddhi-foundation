
import { useState } from "react";
import { FaPaw, FaTint, FaLeaf, FaHeart } from "react-icons/fa";
import { GiCow } from "react-icons/gi";

import fed1 from "../assets/cow/cowFeeder.png";
import fed2 from "../assets/cow/cowFeeder2.png";
import fed3 from "../assets/cow/cowFeeder3.png";
import fed4 from "../assets/cow/cowFeeder4.png";

import Footer from "../components/Footer";

import "../css/cowFeeder.css";

function CowFeeder() {
    const price = 200;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(fed1);

    // Add your other cow feeder images here when available
    const beltImages = [fed1, fed2, fed3, fed4];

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
        <div id="feeder-page">

            {/* Product Section */}
            <section id="feeder-container">

                {/* Image Gallery */}
                <div id="feeder-gallery">

                    <div id="feeder-main-image">
                        <img src={selectedImage} alt="Cow food and water feeder" />
                    </div>

                    <div id="feeder-thumbnails">
                        {beltImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Cow feeder view ${index + 1}`}
                                onClick={() => setSelectedImage(image)}
                                className={
                                    selectedImage === image
                                        ? "selected-feeder-image"
                                        : ""
                                }
                            />
                        ))}
                    </div>

                </div>

                {/* Product Details */}
                <div id="feeder-details">

                    <p id="feeder-category">
                        <GiCow /> COW FEEDER DONATION
                    </p>

                    <h1>Food & Water Feeder for Cows</h1>

                    <p id="feeder-description">
                        Help stray cows get access to clean food and
                        fresh drinking water. Providing proper feeding
                        spaces helps cows stay healthy and prevents
                        them from searching for food in garbage and
                        unsafe places.
                    </p>

                    <h2 id="feeder-price">₹{price} <span>/ piece</span></h2>

                    <div id="feeder-features">

                        <div className="feeder-feature">
                            <FaLeaf />
                            <p>Clean food access</p>
                        </div>

                        <div className="feeder-feature">
                            <FaTint />
                            <p>Fresh drinking water</p>
                        </div>

                        <div className="feeder-feature">
                            <FaHeart />
                            <p>Supports stray cows</p>
                        </div>

                    </div>

                    <div id="feeder-about">
                        <h3>Why is this feeder important?</h3>

                        <p>
                            Many stray cows struggle to find clean
                            food and drinking water on roads and
                            public places. They often search for
                            leftover food near garbage areas, which
                            can affect their health. A proper feeder
                            provides a safer and cleaner place for
                            feeding and drinking water.
                        </p>

                        <p>
                            Your small contribution can help provide
                            feeding facilities for stray cows and
                            support their health and well-being.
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
                    <div id="feeder-payment">

                        <div className="payment-row">
                            <span>Price per feeder</span>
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
            <section id="feeder-impact">

                <h2>Your Small Help Makes a Big Difference</h2>

                <p>
                    Together, we can provide clean food and
                    drinking water for stray cows.
                </p>

                <div id="feeder-impact-card">
                  <GiCow color="black"  size={50} />
                    <h3>One Feeder, Many Happy Cows</h3>
                    <p>
                        Help us provide clean feeding spaces
                        and fresh drinking water to stray cows
                        and support their healthy lives.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default CowFeeder;
