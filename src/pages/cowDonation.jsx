import mainImage from "../assets/cowDonationMain.png";
import { useNavigate } from "react-router-dom";
import "../css/cowDonation.css";
import belt from "../assets/cowBelt.png";
import food from "../assets/cowFood.png";
import feeder from "../assets/cowFeeder.png";
import medi from "../assets/cowMed.png";
import transport from "../assets/cowEmg.png";
import Footer from "../components/Footer.jsx";

import {
    FaDog,
    FaPaw,
    FaBone,
    FaHeart,
    FaHouse,
    FaGift,
    FaBriefcaseMedical,
    FaHandHoldingHeart
} from "react-icons/fa6";

import { GiDogBowl, GiSittingDog } from "react-icons/gi";
function cowDonation(){
    const navigation =useNavigate();
    const cowItems=[
        {
            id:1,
            name:"Reflective Neck belt",
            des:"Keep cows visible and safe on roads, day and night",
            price:"₹ 100",
            quantity:"/piece",
            image:belt,
            path:"/cowBelt",
        },
        {
            id:2,
            name:"Cow Food kit",
            des:"Provide fresh fodder, vegetables and nutritious food for hungry cows",
            price:"₹ 120",
            quantity:"/pack",
            image:food,
            path:"/cowFood",
        },
        {
            id:3,
            name:"Cow Feeder",
            des:"Help stray cows get clean food and fresh drinking water",
            price:"₹ 200",
            quantity:"/piece",
            image:feeder,
            path:"/cowFeeder",
        },
        {
            id:4,
            name:"Emergency Rescue & Transportation",
            des:"Help injured and abandoned cows reach a safe place for treatment",
            price:"₹ 450",
            quantity:"/service",
            image:transport,
            path:"/cowService",
            
        },
         {
            id:5,
            name:"Veterinary Medicines & Healthcare",
            des:"Support medical treatment and care for sick and injured stray cows",
            price:"₹ 180",
            quantity:"/pack",
            image:medi,
            path:"/cowMed",
        },
        
    ]
    return(
        <div id="cow-page">
        <div id="main-image-div">
            <img id="main-image" src={mainImage}/>
            <h1>join Us <br  /> to protect the cows</h1>
            <h2>your small contribution makes a big differnce</h2>
            <FaPaw id="icon1"/>
            <FaPaw id="icon2"/>
            <FaPaw id="icon3"/>
            <FaHeart id="icon4"/>
        </div>

        <div id="cards-div">
            <FaHeart id="heart-icon"/>
           
            <FaPaw id="paw-icon1"/>
            <FaPaw id="paw-icon2"/>
            <FaBriefcaseMedical id="medi-icon1"/>
             <FaBriefcaseMedical id="medi-icon2"/>
            <FaGift id="gift-icon1"/>
            <FaGift id="gift-icon2"/>
            <FaHandHoldingHeart id="hold-icon" />
            {cowItems.map((item)=>(
               
                <div id="cow-card" key={item.id}>
                    <img src={item.image}/>
                     <div id="texts">
                        <p id="headings">{item.name}</p>
                        <p id="subtitles">{item.des}</p>
                        <p id="cost">{item.price}{item.quantity}</p>
                        <button onClick={()=>navigation(item.path)}>Donate</button>
                        
                    </div>
                        
                    </div>
            
                
            ))}

        </div>
        <Footer />

       </div> 
    )
}
export default cowDonation;