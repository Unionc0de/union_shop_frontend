import { useState } from "react";
import {Link,NavLink} from "react-router-dom"
import { useAuth } from "../../contexts/AuthContext";
import { useCart} from "../../contexts/CartContext";
import logo from '../../assets/logo3.png';
import LoginPage from "../../pages/LoginPage/LoginPage"
import './Header.css'

export default function Header(){
    const { user, logout, isAuthenticated } = useAuth();
    const { getTotalItems } = useCart();
    
    const handleLogout = () => {
        logout();
        window.location.href = '/';
    };
    
    return(
        <header className="header">
            <div className="header_container">
                <Link to = "/">
                    <img src={logo} className="header_logo"></img>
                </Link>
                <nav className="header-navigation"> 
                    <NavLink to="/catalog/shirts" className={({ isActive }) => 
                    `header_nav-link ${isActive ? 'header__nav-link--active' : ''}`}>
                    Футболки
                    </NavLink>
                    <NavLink to="/catalog/hoodie" className={({ isActive }) => 
                    `header_nav-link ${isActive ? 'header__nav-link--active' : ''}`}>
                    Худи
                    </NavLink>
                    <NavLink to="/catalog/jeans" className={({ isActive }) => 
                    `header_nav-link ${isActive ? 'header__nav-link--active' : ''}`}>
                    Джинсы
                    </NavLink>
                    <NavLink to="/catalog/shorts" className={({ isActive }) => 
                    `header_nav-link ${isActive ? 'header__nav-link--active' : ''}`}>
                    Шорты
                    </NavLink>
                    <NavLink to="/catalog/sneakers" className={({ isActive }) => 
                    `header_nav-link ${isActive ? 'header__nav-link--active' : ''}`}>
                    Кроссовки
                    </NavLink>
                    <NavLink to="/catalog/accessories" className={({ isActive }) => 
                    `header_nav-link ${isActive ? 'header__nav-link--active' : ''}`}>
                    Аксессуары
                    </NavLink>
                </nav>
                 <div className="login-container">
                    {isAuthenticated ? (
                        <>
                            <span className="user-email">{user?.email}</span>
                            <Link to="/cart" className="cart-button-link">
                                <button className="cart-button">
                                    {getTotalItems() > 0 && (
                                        <span className="cart-count">{getTotalItems()}</span>
                                    )}
                                </button>
                            </Link>
                            <button onClick={handleLogout} className="logout-button"></button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <button className="login-button">Вход</button>
                            </Link>
                            <Link to="/register">
                                <button className="login-button">Регистрация</button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}
