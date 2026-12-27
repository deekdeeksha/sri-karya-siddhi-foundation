import { useState } from "react";
import { FaHeart, FaMoon, FaPaw, FaShieldAlt } from "react-icons/fa";

import food1 from "../assets/dog/food1.png";
import food2 from "../assets/dog/food5.png";
import food3 from "../assets/dog/food6.png";
import food4 from "../assets/dog/food7.png";
import food5 from "../assets/dog/food8.png";
import food6 from "../assets/dog/food9.png";
import Footer from "../components/Footer";

import "../css/dogFood.css";
function DogFood(){
    const price=80;
    const[quantity,setQuantity]=useState(1);
    const[selectedImage,setSelectedImage]=useState(food1);

    const foodImages=[food1,food2,food3,food4,food5,food6];

    const totalAmount=price*quantity;

    const increaseQuantity =()=>{
        setQuantity(quantity+1);
    }

    const decreaseQuantity=()=>{
        if(quantity>1){
            setQuantity(quantity-1);
        }
    };

    const handlePayment=()=>{
        alert(`Thank you for supporting our dogs!\nQuantity: ${quantity}\nTotal Amount: ₹${totalAmount}`);
    };

    return(
        <div id="food-page">

              {/* Product Section */}
            <section id="food-container">

                
                {/* Image Gallery */}
                <div id="food-gallery">

                    <div id="food-main-image">
                        <img src={selectedImage} alt="dog food"/>
                    </div>
                    
                    <div id="food-thumbnails">
                        {foodImages.map((image,index)=>(
                            <img
                            key={index}
                            src={image}
                            alt={`Dog food view ${index+1}`}
                            onClick={()=>setSelectedImage(image)}
                            className={
                                    selectedImage === image
                                        ? "selected-food-image"
                                        : ""
                                }
                            />
                        ))}
                    </div>
                </div>
                
                {/* food Details */}
                <div id="food-details">
                
                <p id="food-category">
                <FaPaw /> DOG CARE DONATION
                </p>
                
                <h1>Nutritious Food for Street Dogs</h1>

                <p id="food-description">
                        Help feed hungry street dogs by donating nutritious
                        dog food. Your contribution provides essential
                        nutrients and energy, helping stray dogs stay
                        healthy, active and strong.
                    </p>

                <h2 id="food-price">₹{price} <span>/ kit</span></h2>   

                <div id="food-feature">
                    <div className="food-feature">
                        <FaShieldAlt/>
                        <p>Supports good health</p>
                    </div>

                    <div className="food-feature">
                        <FaMoon/>
                        <p>Helps feed hungry dogs daily</p>
                    </div>

                    <div className="food-feature">
                        <FaHeart/>
                        <p>Provides care and nourishment</p>
                    </div>
                </div>

                 <div id="food-about">
                        <h3>What the kit includes?</h3>

                    <p>
                    Each nutritious food kit contains a variety of food items
                    to provide street dogs with a balanced and healthy meal:
                    </p>

                    <ul id="food-kit-list">
                        <li>Dog Biscuits – For energy and tasty treats.</li>
                        <li>Eggs – A good source of protein.</li>
                        <li>Meat – Provides essential protein and nutrients.</li>
                        <li>Curd – Supports digestion and gut health.</li>
                        <li>Milk – Provides calcium and nutrients (in suitable amounts).</li>
                        <li>Rice – A source of carbohydrates and energy.</li>
                        <li>Pedigree – Nutritious dog food for daily feeding.</li>
                    </ul>
                       
                        <h3>Why is dog food important?</h3>

                        <p>
                           Many street dogs struggle to find sufficient
                            food every day. Lack of proper nutrition can
                            lead to weakness, illness and poor health.
                            Providing nutritious food helps them maintain
                            their energy and overall well-being. 
                        </p>

                        <p>
                            Your small donation can provide a meal to
                            hungry dogs and help us care for animals
                            that need food and support.
                        </p>
                    </div>
                
                 {/* Quantity Selector */}
                <div id="quantity-section">
                    <h3>Select Quantity</h3>
                    <div id="quantity-control">
                        <button onClick={decreaseQuantity}>-</button>
                        <span>{quantity}</span>
                        <button onClick={increaseQuantity}>+</button>
                    </div>
                </div>
               
                 {/* Payment Details */}
               <div id="food-payment">
                <div className="payment-row">
                    <span>price per packet</span>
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
                        Together, we can ensure that no street dog
                    goes hungry.
                    </p>
            
                    <div id="food-impact-card">
                        <FaPaw />
                        <h3>One Meal, One Happy Life</h3>
                    <p>
                       Help us provide nutritious food to hungry
                        street dogs and give them the care they deserve.
                    </p>
                    </div>
            
                </section>

                 {/* Existing Footer */}
                <Footer/>
        </div>
    );
}
export default DogFood;