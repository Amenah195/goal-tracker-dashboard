import { useContext, useEffect } from "react";
import Navbar from "../components/Navbar";
import { GoalContext } from "../context/GoalContext";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";

import {
    Container,
    Card,
    CardContent,
    Typography,
    Button,
    Divider,
} from "@mui/material";

export default function Settings() {
    const { darkMode, setDarkMode } =
        useContext(GoalContext);

    const { language, setLanguage } =
        useContext(LanguageContext);

    const t = translations[language];

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
    }, [darkMode]);

    return (
        <>
            <Navbar />

            <Container maxWidth="sm" sx={{ mt: 5 }}>
                <Card
                    sx={{
                        borderRadius: 4,
                        boxShadow: 4,
                    }}
                >
                    <CardContent>

                        <Typography
                            variant="h4"
                            fontWeight="bold"
                            textAlign="center"
                            gutterBottom
                        >
                            ⚙️ {t.settings}
                        </Typography>

                        <Divider sx={{ mb: 3 }} />

                        {/* Language Card */}

                        <Card
                            sx={{
                                mb: 3,
                                borderRadius: 3,
                                boxShadow: 2,
                            }}
                        >
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    gutterBottom
                                >
                                    🌐 {t.language}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mb: 2 }}
                                >
                                    {t.changeLanguage}
                                </Typography>

                                <Button
                                    variant="contained"
                                    fullWidth
                                    sx={{
                                        height: 50,
                                        borderRadius: 2,
                                    }}
                                    onClick={() =>
                                        setLanguage(
                                            language === "en"
                                                ? "fa"
                                                : "en"
                                        )
                                    }
                                >
                                    {language === "en"
                                        ? "فارسی"
                                        : "English"}
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Theme Card */}

                        <Card
                            sx={{
                                borderRadius: 3,
                                boxShadow: 2,
                            }}
                        >
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    gutterBottom
                                >
                                    🌙 {t.theme}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mb: 2 }}
                                >
                                    {t.changeTheme}
                                </Typography>

                                <Button
                                    variant="contained"
                                    color={
                                        darkMode
                                            ? "secondary"
                                            : "primary"
                                    }
                                    fullWidth
                                    sx={{
                                        height: 50,
                                        borderRadius: 2,
                                    }}
                                    onClick={() =>
                                        setDarkMode(!darkMode)
                                    }
                                >
                                    {darkMode
                                        ? ` ☀️ ${t.lightMode}`
                                        : `🌙 ${t.darkMode}`}
                                </Button>
                            </CardContent>
                        </Card>

                    </CardContent>
                </Card>
            </Container>
        </>
    );
}