import "./Footer.css"
import img from "../../assets/logo3.png"
import { useState } from "react";
import {Link,NavLink} from "react-router-dom"

export default function Footer(){
    return(
        <div className="footer-container">
            <nav className="footer-navigation"> 
                <Link to = "/">
                    <img className="footer-image" src={img}></img>
                </Link>
                <div className="footer-links">
                    <NavLink to="/catalog/shirts" className={({ isActive }) => 
                    `footer_nav-link ${isActive ? 'footer__nav-link--active' : ''}`}>
                    Футболки
                    </NavLink>
                    <NavLink to="/catalog/hoodie" className={({ isActive }) => 
                    `footer_nav-link ${isActive ? 'footer__nav-link--active' : ''}`}>
                    Худи
                    </NavLink>
                    <NavLink to="/catalog/jeans" className={({ isActive }) => 
                    `footer_nav-link ${isActive ? 'footer__nav-link--active' : ''}`}>
                    Джинсы
                    </NavLink>
                    <NavLink to="/catalog/shorts" className={({ isActive }) => 
                    `header_nav-link ${isActive ? 'header__nav-link--active' : ''}`}>
                    Шорты
                    </NavLink>
                    <NavLink to="/catalog/sneakers" className={({ isActive }) => 
                    `footer_nav-link ${isActive ? 'footer__nav-link--active' : ''}`}>
                    Кроссовки
                    </NavLink>
                    <NavLink to="/catalog/accessories" className={({ isActive }) => 
                    `footer_nav-link ${isActive ? 'footer__nav-link--active' : ''}`}>
                    Аксессуары
                    </NavLink>
                </div>
            </nav>
        </div>
    )
}