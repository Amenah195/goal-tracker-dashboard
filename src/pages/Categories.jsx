import { useContext } from "react";
import Navbar from "../components/Navbar";
import { GoalContext } from "../context/GoalContext";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";

import {
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
} from "@mui/material";

export default function Categories() {
    const { goals } = useContext(GoalContext);
    const { language } = useContext(LanguageContext);
    const t = translations[language];

    const categories = [...new Set(
        goals.map((goal) => goal.category)
    )];

    return (
        <>
            <Navbar />

            <Container sx={{ mt: 4 }}>
                <Typography
                    variant="h4"
                    gutterBottom
                    fontWeight="bold"
                >
                    {t.categoriesTitle}
                </Typography>

                <Grid container spacing={3}>
                    {categories.map((category) => {
                        const categoryGoals =
                            goals.filter(
                                (goal) =>
                                    goal.category === category
                            );

                        const activeCount =
                            categoryGoals.filter(
                                (goal) =>
                                    goal.status === "active"
                            ).length;

                        const completedCount =
                            categoryGoals.filter(
                                (goal) =>
                                    goal.status === "completed"
                            ).length;

                        return (
                            <Grid
                                item
                                xs={12}
                                sm={6}
                                md={4}
                                key={category}
                                sx={{ display: "flex" }}
                            >
                                <Card sx={{ height: "100%", }}>
                                    <CardContent>

                                        <Typography
                                            variant="h6"
                                        >
                                            {category}
                                        </Typography>

                                        <Typography>
                                            {t.total}:{" "}
                                            {categoryGoals.length}
                                        </Typography>

                                        <Typography>
                                            {t.active}: {activeCount}
                                        </Typography>

                                        <Typography>
                                            {t.completed}:{" "}
                                            {completedCount}
                                        </Typography>

                                    </CardContent>
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            </Container>
        </>
    );
}