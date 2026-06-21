import Header from "../../components/Header/Header"
import LoginForm from "../../components/LoginForm/LoginForm"
import "./LoginPage.css"

export default function LoginPage(){
    return(
        <div className="login-page">
            <Header/>
            <LoginForm/>
        </div>
    )
}