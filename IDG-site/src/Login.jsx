import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import { useTranslation } from "react-i18next";
import { LanguageChange } from "./lang-helper";

import admin_profile from "./assets/admin_profile.png";
import logo_idg from "./assets/logo_idg.png";
import logo_lock from "./assets/lock.svg";
import logo_profile from "./assets/profile.svg";

function Login() {
  const { t } = useTranslation();
  const [User, setUser] = useState("");
  const [Password, setPassword] = useState("");
  const [Failed, setFailed] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (User.trim().toLowerCase() === "yann" && Password === "passwd") {
      navigate("/Admin");
    } else {
      setFailed("Wrong password or user.\nPlease try again");
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleLogin();
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  return (
    /* Everything is fitted inside one function */
    <div className="LoginContainer">
      {/* IDG LOGO */}
      <img src="/logo_idg.png" alt="Logo" className="corner_logo" />
      {/* CAE LOGO */}
      <img src="/CAE.svg" alt="CAE" className="cae_logo_login" />
      <div id="lang-selector">{LanguageChange}</div>

      {/* Header section for Title */}
      <div className="header">
        {/* <img src={admin_profile} alt=""/> */}
        <div className="text">{t("adminlogin")}</div>
      </div>

      {/* All Inputs */}
      <div className="inputs">
        <div className="input">
          <img src={logo_profile} width={60} height={60} alt="" />
          <input
            onChange={(e) => setUser(e.target.value)}
            value={User}
            type="text"
            placeholder={t("userplaceholder")}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div className="input">
          <img src={logo_lock} width={60} height={60} alt="" />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={Password}
            type="password"
            placeholder={t("passwordplaceholder")}
            onKeyDown={handleKeyDown}
          />
        </div>
      </div>

      {/* Login Failed Message */}
      {Failed && <div className="Failed">{Failed}</div>}

      {/* Login & Back Buttons */}
      <div className="SubmitContainer">
        <button onClick={handleLogin}>{t("login")}</button>
        <button onClick={handleBack}>{t("back")}</button>
      </div>
    </div>
  );
}

export default Login;
