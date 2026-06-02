import { useState, useContext } from "react";
import { GoalContext } from "../context/GoalContext";
import Navbar from "../components/Navbar";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";
import {
    Container,
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    MenuItem,
} from "@mui/material";

export default function NewGoal() {
    const { goals, setGoals } = useContext(GoalContext);
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const [target, setTarget] = useState("");

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newGoal = {
            id: Date.now(),
            title,
            category,
            progress: 0,
            target: Number(target),
            status: "active",
        };
        setGoals([...goals, newGoal]);

        setTitle("");
        setCategory("");
    };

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
                            textAlign="center"
                            fontWeight="bold"
                            gutterBottom
                        >
                            🎯 {t.newGoal}
                        </Typography>

                        <TextField
                            label={t.title}
                            value={title}
                            onChange={(e) =>
                                setTitle(e.target.value)
                            }
                            fullWidth
                            sx={{ mb: 2 }}
                        />

                        <TextField
                            label={t.category}
                            select
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                            fullWidth
                            sx={{ mb: 2 }}
                        >
                            <MenuItem value="Study">
                                Study
                            </MenuItem>

                            <MenuItem value="Health">
                                Health
                            </MenuItem>

                            <MenuItem value="Work">
                                Work
                            </MenuItem>
                        </TextField>

                        <TextField
                            label={t.target}
                            type="number"
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            fullWidth
                            sx={{ mb: 3 }}
                        />

                        <Button
                            variant="contained"
                            fullWidth
                            size="large"
                            onClick={handleSubmit}
                        >
                            ➕ {t.createGoal}
                        </Button>

                    </CardContent>
                </Card>
            </Container>
        </>


    );
}