import mainImage from "../assets/cow/cowDonationMain.png";
import { useNavigate } from "react-router-dom";
import "../css/cowDonation.css";
import belt from "../assets/cow/cowBelt.png";
import food from "../assets/cow/cowFood.png";
import feeder from "../assets/cow/cowFeeder.png";
import medi from "../assets/cow/cowMed.png";
import transport from "../assets/cow/cowEmg.png";
import Footer from "../components/Footer.jsx";
import {
  FaGift,
  FaBriefcaseMedical,
  FaHeart,
  FaLeaf,
  FaHandHoldingHeart
} from "react-icons/fa6";

import {
  GiCow,
  GiMilkCarton,
} from "react-icons/gi";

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
            <h1>Your Kindness <br/>Can Make a Difference</h1>
            <h2>Your small contribution makes a big difference</h2>

            <GiCow id="cowMain"/>
            <FaHeart id="icon4"/>

        </div>

        <div id="cards-div">
            <GiCow id="cow-icon"/>
            <FaLeaf id="leaf-icon2"/>
            <GiMilkCarton id="milk-icon1"/>
             <FaBriefcaseMedical id="medi-icon2"/>
            <FaGift id="gift-icon1"/>
            <GiMilkCarton id="milk-icon2"/>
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