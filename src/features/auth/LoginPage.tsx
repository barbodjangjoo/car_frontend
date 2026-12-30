import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Brand } from "../../shared/ui/Brand";
import { LoginForm } from "./components/LoginForm";

export function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-visual">
        <img src="/red-drive.jpg" alt="خودرو اسپرت در نور قرمز" />
        <div>
          <span className="eyebrow">WELCOME TO YOUR WORLD</span>
          <h1>
            مسیر تو.
            <br />
            قوانین تو.
            <br />
            <em>گاراژ تو.</em>
          </h1>
        </div>
      </div>
      <div className="login-content">
        <Brand />
        <Link to="/" className="back-link">
          بازگشت به خانه <ArrowLeft size={17} />
        </Link>
        <LoginForm />
        <small>هر خودرو، یک داستان. داستان تو از اینجا شروع می‌شود.</small>
      </div>
    </div>
  );
}
