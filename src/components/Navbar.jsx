import { Link } from "react-router-dom";
import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";

export default function Navbar() {

    const { language, setLanguage } = useContext(LanguageContext);

    const t = translations[language];
    return (
        <nav
            style={{
                display: "flex",
                gap: "15px",
                padding: "15px",
                background: "#1976d2",
                flexWrap: "wrap",
                justifyContent: "center",
            }}
        >
            <Link to="/" style={{ color: "white", textDecoration: "none", }}>
                {t.dashboard}
            </Link>

            <Link to="/goals" style={{ color: "white", textDecoration: "none", }}>
                {t.goals}
            </Link>
            <Link to="/goals/new" style={{ color: "white", textDecoration: "none", }}>
                {t.newGoal}
            </Link>

            <Link to="/categories" style={{ color: "white", textDecoration: "none", }}>
                {t.categories}
            </Link>

            <Link to="/settings" style={{ color: "white", textDecoration: "none", }}>
                {t.settings}
            </Link>
            <button onClick={() => setLanguage(language === "en" ? "fa" : "en")}>
                {language === "en" ? "FA" : "EN"}
            </button>
        </nav>
    );
}