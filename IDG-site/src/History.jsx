import { useState, useEffect } from "react";
import { apiGet } from "./api";
import admin_profile from "./assets/admin_profile.png";
import "./Guest.css";
import Search from "./Search";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
const itemList = true;

function History() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/");
  };
  const handleBack = () => {
    navigate("/Admin");
  };
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet("/tool");
        setTools(data);
      } catch (e) {
        setErr(String(e));
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  if (loading) return <div>{t("loading")}</div>;
  if (err) return <div className="text-red-600">Error: {err}</div>;

  return (
    <div className="container">
      <div className="top_section">
        <img src="/logo_idg.png" alt="Logo" className="corner_logo" />
        <img src="/CAE.svg" alt="CAE" className="cae_logo" />
        <div className="header_content">
          <h2>{t("reqhistory_complete")}</h2>
        </div>
        <div className="Login">
          <button onClick={handleLogout}>{t("logout")}</button>
        </div>
        <div className="back_admin">
          <button onClick={handleBack}>{t("back")}</button>
        </div>
      </div>

      <div className="bottom_section">
        <div className="table_section">
          <Search data={tools} info={"reqHistory"} />
        </div>
      </div>
    </div>
  );
}

export default History;
