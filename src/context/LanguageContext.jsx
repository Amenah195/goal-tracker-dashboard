import { createContext, useState } from "react";

export const LanguageContext = createContext();

export default function LanguageProvider({ children }) {
    const [language, setLanguage] = useState("en");

    document.body.dir = language === "fa" ? "rtl" : "ltr";

    return (
        <LanguageContext.Provider
            value={{ language, setLanguage }}
        >
            {children}
        </LanguageContext.Provider>
    );
}