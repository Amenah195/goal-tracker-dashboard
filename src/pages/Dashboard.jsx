import { useContext } from "react";
import Navbar from "../components/Navbar";
import { GoalContext } from "../context/GoalContext";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";
import { Link } from "react-router-dom";

import {
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    LinearProgress,
    Box,
} from "@mui/material";

export default function Dashboard() {
    const { goals, xp, streak, } = useContext(GoalContext);
    const { language } = useContext(LanguageContext);

    const t = translations[language];

    const totalGoals = goals.length;

    const activeGoals = goals.filter(
        (goal) => goal.status === "active"
    ).length;

    const completedGoals = goals.filter(
        (goal) => goal.status === "completed"
    ).length;

    const completionRate =
        totalGoals > 0
            ? Math.round(
                (completedGoals / totalGoals) * 100
            )
            : 0;

    return (
        <>
            <Navbar />

            <Container sx={{ mt: 4 }}>

                <Typography
                    variant="h4"
                    gutterBottom
                    fontWeight="bold"
                >
                    {t.dashboard}
                </Typography>

                <Grid container spacing={3}>

                    <Grid item xs={12} sm={6} md={3}>
                        <Card
                            sx={{
                                height: "100%",
                                borderRadius: 3,
                                boxShadow: 3,
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6">
                                    {t.totalGoals}
                                </Typography>
                                <Typography variant="h4">
                                    {totalGoals}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Card
                            sx={{
                                height: "100%",
                                borderRadius: 3,
                                boxShadow: 3,
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6">
                                    {t.activeGoals}
                                </Typography>
                                <Typography variant="h4">
                                    {activeGoals}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Card
                            sx={{
                                height: "100%",
                                borderRadius: 3,
                                boxShadow: 3,
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6">
                                    {t.completedGoals}
                                </Typography>
                                <Typography variant="h4">
                                    {completedGoals}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Card
                            sx={{
                                height: "100%",
                                borderRadius: 3,
                                boxShadow: 3,
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6">
                                    XP
                                </Typography>
                                <Typography variant="h4">
                                    {xp}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Card
                            sx={{
                                height: "100%",
                                borderRadius: 3,
                                boxShadow: 3,
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6">
                                    {t.streak}
                                </Typography>

                                <Typography variant="h4">
                                    {streak}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>

                </Grid>

                <Card sx={{ mt: 4 }}>
                    <CardContent>

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            {t.completionRate}
                        </Typography>

                        <Box sx={{
                            mb: 2,
                            height: "100%",
                            borderRadius: 3,
                            boxShadow: 3,
                        }}>
                            <LinearProgress
                                variant="determinate"
                                color="success"
                                value={completionRate}
                            />
                        </Box>

                        <Typography>
                            {completionRate}%
                        </Typography>

                    </CardContent>
                </Card>

            </Container>
        </>
    );
}