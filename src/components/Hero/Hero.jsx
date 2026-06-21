import "./Hero.css" 
import img from "../../assets/hero-img.png";
import { Link, useNavigate } from "react-router-dom";
export default function Hero(){
    const navigate = useNavigate()
    return(
        <div className="hero-container">
            <img src="https://i.pinimg.com/736x/cd/73/26/cd7326c5cf819ed105298f3562d0ab1f.jpg" alt="hero-img" className="hero-image"></img>
            <h1 className="hero-title">Union shop</h1>
            <p className="hero-subtitle">Стиль может быть доступным</p>
            <Link to="/catalog">
                <button className="hero-button">Каталог</button>
            </Link>
        </div>
    );
}