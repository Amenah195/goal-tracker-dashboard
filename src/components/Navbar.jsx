import { Link } from "react-router-dom";
import { useContext } from "React";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";

export default function Navbar() {

    const { language, setLanguage } = useContext(LanguageContext);

    const t = translations[language];
    return (
        <nav
            style={{
                display: "flex",
                gap: "20px",
                padding: "15px",
                background: "#1976d2",
            }}
        >
            <Link to="/" style={{ color: "white" }}>
                {t.dashboard}
            </Link>

            <Link to="/goals" style={{ color: "white" }}>
                {t.goals}
            </Link>

            <Link to="/categories" style={{ color: "white" }}>
                {t.categories}
            </Link>

            <Link to="/settings" style={{ color: "white" }}>
                {t.settings}
            </Link>
            <button onClick={() => setLanguage(language === "en" ? "fa" : "en")}>
                {language === "en" ? "FA" : "EN"}
            </button>
        </nav>
    );
}