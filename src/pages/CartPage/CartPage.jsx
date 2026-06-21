import { useCart } from '../../contexts/CartContext';
import { Link } from 'react-router-dom';
import './CartPage.css';
import Header from '../../components/Header/Header';

export default function CartPage() {
    const { 
        cartItems, 
        updateQuantity, 
        removeFromCart, 
        getTotalPrice,
        getTotalItems 
    } = useCart();

    return (
        <>
            <Header />
            <div className="cart-page">
                {cartItems.length === 0 ? (
                    <div className="cart-empty">
                        <h2>Корзина пуста</h2>
                        <p>Добавьте товары в корзину, чтобы оформить заказ</p>
                        <Link to="/catalog" className="continue-shopping">
                            Перейти в каталог
                        </Link>
                    </div>
                ) : (
                    <>
                        <h1 className="cart-title">Корзина</h1>
                        
                        <div className="cart-content">
                            {/* Список товаров */}
                            <div className="cart-items">
                                {cartItems.map(item => (
                                    <div key={item.id} className="cart-item">
                                        <img 
                                            src={item.image_url} 
                                            alt={item.name} 
                                            className="cart-item-image" 
                                        />
                                        
                                        <div className="cart-item-info">
                                            <h3 className="cart-item-name">{item.name}</h3>
                                            <p className="cart-item-price">
                                                {Number(item.price).toLocaleString()} ₽
                                            </p>
                                        </div>
                                        
                                        <div className="cart-item-quantity">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="quantity-btn"
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="quantity-value">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="quantity-btn"
                                            >
                                                +
                                            </button>
                                        </div>
                                        
                                        <div className="cart-item-total">
                                            {(item.price * item.quantity).toLocaleString()} ₽
                                        </div>
                                        
                                        <button 
                                            onClick={() => removeFromCart(item.id)}
                                            className="remove-btn"
                                            title="Удалить товар"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="cart-summary">
                                <h3>Итого</h3>
                                
                                <div className="summary-line">
                                    <span>Товары ({getTotalItems()} шт.)</span>
                                    <span>{getTotalPrice().toLocaleString()} ₽</span>
                                </div>
                                
                                <div className="summary-line total">
                                    <span>Итого к оплате</span>
                                    <span>{getTotalPrice().toLocaleString()} ₽</span>
                                </div>
                                
                                <div className="checkout-wrapper">
                                    <Link to="/checkout" className="checkout-btn">
                                        Оформить заказ
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}