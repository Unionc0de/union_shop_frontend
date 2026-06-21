import { useNavigate } from "react-router-dom"
import "./RegistartionForm.css"
import { useState } from "react";

export default function RegistrationForm(){
    const navigate = useNavigate();
    const[formData,setFormData] = useState({
        full_name:'',
        email:'',
        password:'',
        confirmPassword:''
    })

    const[error,setError] = useState('');

    const handleChange = (e) => {
        const{name,value} = e.target;
        setFormData(prev=>({...prev,[name]:value}));
        setError('');
    }

    const handleSubmit = async(e) => {
        e.preventDefault();

        if(formData.password != formData.confirmPassword){
            setError('Пароли не совпадают');
            return;
        }

        if(formData.password.length < 6){
            setError('Пароль должен содержать минимум 6 символов');
            return;
        }

        try{
            const response = await fetch('http://localhost:5000/api/auth/register',{
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({
                    full_name:formData.full_name,
                    email:formData.email,
                    password:formData.password
                })
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Ошибка регистрации');
            }

            navigate('/login');
        }
        catch(error){
            setError(error.message);
        }
    }

    return(
        <div className="form-container">
            <form onSubmit={handleSubmit} className="registartion-form">
                <h1 className="form-title">Регистрация</h1>
                <div className="form-group">
                    <label htmlFor="full_name">ФИО</label>
                    <input
                        type="text"
                        id="full_name"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        placeholder="Иванов Иван Иванович"
                        className="form-input"
                    />
                </div>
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
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="confirmPassword">Повторите пароль</label>
                    <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="form-input"
                    />
                </div>
                {error && <div className="error-message">{error}</div>}
                <button type="submit" className="registartion-form-button">Зарегистрироваться</button>
            </form>
        </div>
    )
}