import "./CatalogPage.css"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/Footer"
import ProductCard from "../../components/ProductCard/ProductCard"
import { useParams } from "react-router-dom"
import { categoryTitles, getProductByCategory} from "../../data/products"
import { useEffect, useState } from "react"
export default function CatalogPage(){
    const params = useParams()
    const category = params.category
    const [products,setProducts] = useState([])
    const title = category ? categoryTitles[category] : "Каталог"

    useEffect(()=>{
        const fetchProducts = async () => {
            let url = "http://localhost:5000/api/products";
            if(category){
               url = `http://localhost:5000/api/products/category/${category}`;
            }

            const response = await fetch(url)
            const data = await response.json();
            setProducts(data);
        }

        fetchProducts();
    },[category])
    return(
        <div className="catalog-page">
            <Header/>
            <h1 className="catalog-title">{title}</h1>
            <div className="product-grid">
                {products.map(p=>(
                    <ProductCard key={p.id} product={p}/>
                ))}
            </div>
            <Footer/>
        </div>
    )
}
