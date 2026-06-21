import { Link } from "react-router-dom";
import "./CatalogCard.css";

export default function CatalogCard({title,image_src,to}){
    return(
        <div className="catalog-card-container">
            <Link to={to} style={{ textDecoration: 'none' }}>
                <img src = {image_src} alt = "Catalog image" className="catalog-card-image"></img>
                <div className="catalog-card-button-container">
                <p className="catalog-card-title">{title}</p>
                    <button className="catalog-card-button"></button>
                </div>
            </Link>
        </div>
    )
}