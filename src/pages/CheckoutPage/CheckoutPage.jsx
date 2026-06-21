import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import './CheckoutPage.css';
import Header from '../../components/Header/Header';

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { token } = useAuth();
    const { cartItems, getTotalPrice, fetchCart } = useCart();
    const [formData, setFormData] = useState({
        shippingAddress: '',
        phone: '',
        comment: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [orderId, setOrderId] = useState(null);

    if (cartItems.length === 0 && !success) {
        navigate('/catalog');
        return null;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Отправляемые данные:', formData);
        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/orders/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Ошибка оформления заказа');
            }

            await fetchCart();
            
            setSuccess(true);
            setOrderId(data.order.id);
            
            setTimeout(() => {
                navigate('/catalog');
            }, 10000);
            
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="checkout-page">
                <div className="success-toast">
                    <div className="success-icon">✅</div>
                    <h2>Заказ оформлен успешно!</h2>
                    <p>Номер вашего заказа: <strong>#{orderId}</strong></p>
                    <p>Мы свяжемся с вами для подтверждения заказа.</p>
                    <p className="redirect-info">Перенаправление в каталог через 10 секунд...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <div className="checkout-header">
                <button onClick={() => navigate('/cart')} className="back-button">
                    В корзину
                </button>
            </div>
            <h1 className="checkout-title">Оформление заказа</h1>
            <div className="checkout-content">
                <div className="checkout-form-container">
                    {error && <div className="checkout-error">{error}</div>}
                    
                    <form onSubmit={handleSubmit} className="checkout-form">
                        <div className="form-group">
                            <label htmlFor="shippingAddress">Адрес доставки *</label>
                            <input
                                type="text"
                                id="shippingAddress"
                                name="shippingAddress"
                                value={formData.shippingAddress}
                                onChange={handleChange}
                                placeholder="г. Ростов-на-Дону, ул. Узорная , д. 47/28"
                                className="form-input"
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="phone">Телефон *</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+7 (918) 553-44-54"
                                className="form-input"
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="comment">Комментарий к заказу</label>
                            <textarea
                                id="comment"
                                name="comment"
                                value={formData.comment}
                                onChange={handleChange}
                                placeholder="Дополнительные пожелания..."
                                className="form-textarea"
                                rows="3"
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            className="checkout-submit"
                            disabled={loading}
                        >
                            {loading ? 'Оформляем...' : 'Подтвердить заказ'}
                        </button>
                    </form>
                </div>
                
                <div className="checkout-summary">
                    <h3>Ваш заказ</h3>
                    
                    <div className="checkout-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="checkout-item">
                                <span>{item.name} × {item.quantity}</span>
                                <span>{(item.price * item.quantity).toLocaleString()} ₽</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="checkout-total">
                        <span>Итого:</span>
                        <span>{getTotalPrice().toLocaleString()} ₽</span>
                    </div>
                </div>
            </div>
        </div>
    );
}