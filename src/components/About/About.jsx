import "./About.css"
import tracking from "../../assets/tracking.png"
import original from "../../assets/original.png"
import joggers from "../../assets/joggers.png"

export default function About(){
    return(
        <div className="about-container">
            <div className="about-column">
                <img src={tracking} alt="about-img" className="about-img"></img>
                <p className="about-subtitle">Быстрая доставка</p>
                <p className="about-text">
                    Доставка по всей Росии от 2 дней.
                    Бесплатная доставка от 5000 руб
                </p>
            </div>
            <div className="about-divider"></div>
            <div className="about-column">
                <img src={original} alt="about-img" className="about-img"></img>
                <p className="about-subtitle">100% Оригинальность</p>
                <p className="about-text">
                    Только оригинальная продукция
                    от именитых streetwear-брендов
                </p>
            </div>
            <div className="about-divider"></div>
            <div className="about-column">
                <img src={joggers} alt="about-img" className="about-img"></img>
                <p className="about-subtitle">Бесплатная примерка</p>
                <p className="about-text">
                    Можно заказать 2 размера 
                    и выбрать тот, который подошел
                </p>
            </div>
        </div>
    )
}