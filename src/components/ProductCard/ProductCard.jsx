import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({product}){
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    
    const handleAddToCart = async() => {
        if(!isAuthenticated){
            if (window.confirm('Для добавления в корзину нужно войти в аккаунт. Перейти на страницу входа?')) {
                navigate('/login');
            }
            return;
        }

        const sucess = await addToCart(product.id,1);
        if(!sucess){
            alert('Ошибка добавления товара в корзину. Попробуйте позже.');
        }
    }

    return(
        <div className='product-card-container'>
            <div className='image-wrap'>
                <img src = {product.image_url} alt = "product card image" className="product-card-image"></img>
            </div>
            <h3 className='product-card-name'>{product.name}</h3>
            <p className='product-card-description'>{product.description}</p>
            <p className='product-card-price'>{Number(product.price).toLocaleString()}₽</p>
            <button className='product-card-button' onClick={handleAddToCart}>В корзину</button>
        </div>
    );
}