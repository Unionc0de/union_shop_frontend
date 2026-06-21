import "./LoginForm.css"
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function LoginForm(){
    const navigate = useNavigate();
    const {login} = useAuth();
    const [formData,setFormData] = useState({
        email: '',
        password: ''
    })

    const [error, setError] = useState(''); 

    const handleChange = (e) => {
        const {name,value} = e.target;
        setFormData(prev=> ({...prev ,[name]:value}));
        setError('');
    }

    const handleSubmit = async(e) => {
        e.preventDefault();

        try{
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method:'POST',
                headers:{
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Ошибка входа');
            }

            login(data.user,data.token)
            navigate('/')
        }

        catch(error){
            setError(error.message);
        }

    }

    return(
        <div className="form-container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h1 className="form-title">Вход в аккаунт</h1>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@mail.com"
                        className="form-input"
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Пароль</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="form-input"
                        required
                    />
                </div>
                {error && <div className="error-message">{error}</div>}
                <button type="submit" className="login-form-button">Войти</button>
            </form>
        </div>
    )
}