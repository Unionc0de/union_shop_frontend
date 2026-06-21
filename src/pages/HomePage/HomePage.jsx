import './HomePage.css';
import { Routes, Route } from 'react-router-dom';

import Header from '../../components/Header/Header';
import Hero from "../../components/Hero/Hero"
import CatalogCard from '../../components/CatalogCard/CatalogCard';
import About from '../../components/About/About';
import Footer from '../../components/Footer/Footer';
import LoginPage from '../../pages/LoginPage/LoginPage';

import tshirt from "../../assets/tshirt.png"
import hoodie from "../../assets/hoodie.png"
import jeans from "../../assets/jeans.png"
import shorts from "../../assets/shorts.png"
import runners from "../../assets/runners.png"
import clock from "../../assets/clocks.png"

export default function HomePage() {
  return (
    <div className="App">
      <Header/>
      <Hero/>
      <p className='title'>Каталог</p>
      <div className="catalog-container">
        <CatalogCard title={"Футболки"} image_src={tshirt} to={"/catalog/shirts"}/>
        <CatalogCard title={"Худи"} image_src={hoodie} to={"/catalog/hoodie"}/>  
        <CatalogCard title={"Джинсы"} image_src={jeans} to={"/catalog/jeans"}/>  
        <CatalogCard title={"Шорты"} image_src={shorts} to={"/catalog/shorts"}/>  
        <CatalogCard title={"Кроссовки"} image_src={runners} to={"/catalog/sneakers"}/>  
        <CatalogCard title={"Акссесуары"} image_src={clock} to={"/catalog/accessories"}/>  
      </div>
      <p className="title">О нас</p>
      <About/>
      <Footer/>
    </div>

  );
}

