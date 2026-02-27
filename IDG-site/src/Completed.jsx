import { useState } from "react";
import admin_profile from "./assets/admin_profile.png";
import "./Guest.css";
import Search from "./Search";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Completed() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const handleBack = () => {
    navigate("/");
  };

  return (
    <div className="container">
      <div className="top_section">
        <img src="/logo_idg.png" alt="Logo" className="corner_logo" />
        <img src="/CAE.svg" alt="CAE" className="cae_logo" />
        <div className="header_content">
          <h2>{t("thanks")}</h2>
        </div>
      </div>

      <div className="bottom_section">
        <div className="table_section">
          <div className="thanks_section">
            <br />
            <h3>{t("crfline_one")}</h3>
            <br />
            <h3>{t("crfline_two")}</h3>
            <h3>{t("crfline_three")}</h3>
          </div>
        </div>
        <div className="two_guest">
          <button onClick={handleBack}>{t("backtorequest")}</button>
        </div>
      </div>
    </div>
  );
}

export default Completed;
