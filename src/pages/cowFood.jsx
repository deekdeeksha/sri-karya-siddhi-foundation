import { useState } from "react";
import { FaPaw, FaLeaf, FaHeart, FaCarrot } from "react-icons/fa";
import { GiCow } from "react-icons/gi";

import food1 from "../assets/cow/cowFood.png";
import food2 from "../assets/cow/cowFood2.png";
import food3 from "../assets/cow/cowFood3.png";
import food4 from "../assets/cow/cowFood4.png";
import Footer from "../components/Footer";

import "../css/cowFood.css";

function CowFood() {
    const price = 120;

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(food1);

    // Add your other cow food images here when available
    const foodImages = [food1, food2, food3, food4];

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
        <div id="food-page">

            {/* Product Section */}
            <section id="food-container">

                {/* Image Gallery */}
                <div id="food-gallery">

                    <div id="food-main-image">
                        <img src={selectedImage} alt="Nutritious food for cows" />
                    </div>

                    <div id="food-thumbnails">
                        {foodImages.map((image, index) => (
                            <img
                                key={index}
                                src={image}
                                alt={`Cow food view ${index + 1}`}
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
                <div id="food-details">

                    <p id="food-category">
                        <GiCow /> COW FOOD DONATION
                    </p>

                    <h1>Nutritious Food Kit for Cows</h1>

                    <p id="food-description">
                        Help feed hungry stray cows with nutritious food
                        kits containing fresh green fodder, vegetables,
                        grass and other healthy food items. Your
                        contribution helps provide proper nutrition
                        to cows in need.
                    </p>

                    <h2 id="food-price">₹{price} <span>/ pack</span></h2>

                    <div id="food-features">

                        <div className="food-feature">
                            <FaLeaf />
                            <p>Fresh green fodder</p>
                        </div>

                        <div className="food-feature">
                            <FaCarrot />
                            <p>Nutritious vegetables</p>
                        </div>

                        <div className="food-feature">
                            <FaHeart />
                            <p>Supports hungry cows</p>
                        </div>

                    </div>

                    <div id="food-about">
                        <h3>Why is this food kit important?</h3>

                        <p>
                            Many stray cows struggle to find sufficient
                            food on roads and in public places. They
                            often depend on leftover food and waste,
                            which may affect their health. Providing
                            fresh fodder and nutritious vegetables
                            helps improve their health and well-being.
                        </p>

                        <p>
                            Your small contribution can provide
                            healthy meals to hungry stray cows and
                            help them live a healthier life.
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
                    <div id="food-payment">

                        <div className="payment-row">
                            <span>Price per food kit</span>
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
            <section id="food-impact">

                <h2>Your Small Help Makes a Big Difference</h2>

                <p>
                    Together, we can provide nutritious food
                    and a healthier life for stray cows.
                </p>

                <div id="food-impact-card">
                  <GiCow color="black"  size={50} />
                    <h3>One Food Kit, One Happy Cow</h3>
                    <p>
                        Help us provide fresh fodder and nutritious
                        food to hungry stray cows and support
                        their health and well-being.
                    </p>
                </div>

            </section>

            {/* Existing Footer */}
            <Footer />

        </div>
    );
}

export default CowFood;
