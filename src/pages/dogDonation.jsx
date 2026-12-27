import mainImage from "../assets/dogDonationMain.png";
import { useNavigate } from "react-router-dom";
import "../css/dogDonation.css";
import belt from "../assets/reflectiveBelt.png";
import food from "../assets/dogfood.png"
import bowl from "../assets/dog/dogBowl.png"
import medi from "../assets/dogMedicines.png";
import bed from "../assets/dogBed.png";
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
function dogDonation(){
    const navigation =useNavigate();
    const dogItems=[
        {
            id:1,
            name:"Reflective Neck belt",
            des:"keep them safe day & night",
            price:"₹ 30",
            quantity:"/piece",
            image:belt,
            path:"/dogBelt",
        },
        {
            id:2,
            name:"Dog Food",
            des:"Fill their bowls, fill their hearts",
            price:"₹ 80",
            quantity:"/pack",
            image:food,
            path:"/dogFood",
        },
        {
            id:3,
            name:"Food bowls",
            des:"Every dog deserves clean drinking water and food",
            price:"₹ 100",
            quantity:"/piece",
            image:bowl,
            path:"/dogBowl",
        },
        {
            id:4,
            name:"Blankets and Beds",
            des:"Your care can help save a life.",
            price:"₹ 100",
            quantity:"/pack",
            image:bed,
            path:"/dogBed"
            
        },
         {
            id:5,
            name:"Medicines",
            des:"Your care can help save a life.",
            price:"₹ 150",
            quantity:"/pack",
            image:medi,
            path:"/dogMed",
        },
        
    ]
    return(
        <div id="dog-page">
        <div id="main-image-div">
            <img id="main-image" src={mainImage}/>
            <h1>join Us <br  /> to protect the dogs</h1>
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
            {dogItems.map((item)=>(
               
                <div id="dog-card" key={item.id}>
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
export default dogDonation;