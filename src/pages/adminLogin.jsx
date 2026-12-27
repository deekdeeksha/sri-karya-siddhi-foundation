import "../css/adminLogin.css";
import BGIMAGE from "../assets/AdminLogin.png";
import Logomain from "../assets/logo.jpeg";
import { FaCashRegister, FaHeart, FaLock, FaPaw, FaPaypal, FaUser, FaUserShield } from "react-icons/fa6";
import { FaHandsHelping } from "react-icons/fa";
function AdminLogin(){
    return(
        <div id="mainBg">
            <img src={BGIMAGE} alt="background image" id="bgImage"/>
            
            <div id="loginNav">
            <img src={Logomain} alt="Sri Karya Siddhi Foundation Logo" id="logomain"/>
            <h1 id="foundationName">Sri Karya Siddhi<br/> Foundation</h1>
            </div>
            <h3 id="missionStatement">Together for a kind and compassionate world</h3>
            
            
            <div id="loginForm">

                <FaPaw class="bgIcons" id="pawIcon"/>
                <FaLock  class="bgIcons" id="lockIconSmall"/>
                <FaPaypal class="bgIcons" id="paypalIcon"/>
                <FaHandsHelping class="bgIcons" id="helpIcon"/>
                <FaUser class="bgIcons" id="userIcon"/>
                <FaCashRegister class="bgIcons" id="cashIcon"/>
                <FaUserShield class="bgIcons" id="shieldIconSmall"/>
                <FaHeart class="bgIcons" id="heartIcon1"/>
                <FaHeart class="bgIcons" id="heartIcon2"/>
                
                

            <FaUserShield id="shieldIcon"/>
            <h1 id="loginTitle">Admin Login</h1>
            <h3 id="loginSubtitle">Access your Dashboard to View donations,<br/>Payment history and more</h3>
            <h2 id="lockIcon">---------------<FaLock/>---------------</h2>

            <div id="usernameDiv">
                <FaUser color="green" size="20px"/>
                <input type="text" placeholder="Enter your username" id="username"/>
            </div>

            <div id="passwordDiv">
                <FaLock color="yellow" size="20px"/>
                <input type="password" placeholder="Enter your password" id="password"/>
            </div>
            
            
            <button id="loginBtn">Login</button>

            </div>  
        </div>

    )
}
export default AdminLogin;