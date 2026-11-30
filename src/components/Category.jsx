import { useNavigate } from "react-router-dom";
import "./Category.css";

function Category(props) {
    const navigation=useNavigate();
    return (
        <div id="main" style={{ backgroundColor: props.bgc }}>
            <img id="image" src={props.image} alt={props.animal} />

            <div id="textBox">
                <p id="icon" style={{ color: props.iconColor }}>
                    {props.icon}
                </p>

                <p id="heading" style={{ color: props.headingColor }}>
                    {props.animal}
                </p>
            </div>

            <p id="subtitle" style={{ color: props.subtitleColor }}>
                {props.descp}
            </p>

            <p id="heart-line">
                <span>♥</span>
            </p>

            <button
                id="btn"
                onClick={()=>navigation(props.path)}
                style={{
                    backgroundColor: props.btn,
                    color: props.btnTextColor
                }}
            >
                {props.btnText || "Explore"} →
            </button>
        </div>
    );
}

export default Category;
