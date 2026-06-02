import { useContext, useState } from "react";
import { GoalContext } from "../context/GoalContext";
import Navbar from "../components/Navbar";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";
import { Link } from "react-router-dom";
import { TextField } from "@mui/material";
import {
    Card,
    CardContent,
    Typography,
    Button,
    LinearProgress,
    Chip,
    Stack,
} from "@mui/material";



export default function Goals() {
    const { goals, setGoals, xp, setXp, streak, setStreak, lastActivity, setLastActivity } = useContext(GoalContext);

    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");

    const deleteGoal = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this goal?"
        );

        if (confirmDelete) {
            setGoals(goals.filter((goal) => goal.id !== id));
        }
    };
    const addProgress = (id) => {
        const updatedGoals = goals.map((goal) => {
            if (goal.id === id) {
                if (goal.progress >= goal.target) {
                    return goal;
                }
                const newProgress = goal.progress + 1;

                return {
                    ...goal,
                    progress: newProgress,
                    status:
                        newProgress >= goal.target ? "completed" : "active",
                };
            }

            return goal;
        });

        setGoals(updatedGoals);
        setXp(xp + 20);
        const today =
            new Date().toDateString();

        if (lastActivity !== today) {
            setStreak(streak + 1);
            setLastActivity(today);
        }
    };

    const editGoal = (id) => {
        const goalToEdit = goals.find((goal) => goal.id === id);

        const newTitle = prompt(
            "Enter new title",
            goalToEdit.title
        );

        if (!newTitle) return;
        const newCategory = prompt(
            "Enter new category",
            goalToEdit.category
        );
        if (!newCategory) return;

        const updatedGoals = goals.map((goal) =>
            goal.id === id
                ? {
                    ...goal,
                    title: newTitle,
                    category: newCategory,
                }
                : goal
        );

        setGoals(updatedGoals);
        setXp(xp + 20);
    };

    const filteredGoals = goals
        .filter((goal) =>
            goal.title
                .toLowerCase()
                .includes(search.toLowerCase())
        )
        .filter((goal) => {
            if (filter === "all") return true;
            return goal.status === filter;
        });

    return (
        <>
            <Navbar />

            <h1>{t.goals}</h1>

            <TextField
                label="Search Goals"
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }

                sx={{
                    mb: 3,
                    width: {
                        xs: "100%",
                        sm: "300px",
                    },
                }}
            />

            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "20px",
                    flexWrap: "wrap",
                }}
            >
                <Button
                    variant={filter === "all" ? "contained" : "outlined"}
                    onClick={() => setFilter("all")}
                >
                    All
                </Button>

                <Button
                    variant={filter === "active" ? "contained" : "outlined"}
                    onClick={() => setFilter("active")}
                >
                    Active
                </Button>

                <Button
                    variant={filter === "completed" ? "contained" : "outlined"}
                    onClick={() => setFilter("completed")}
                >
                    Completed
                </Button>
            </div>

            {filteredGoals.map((goal) => (
                <Card
                    key={goal.id}
                    sx={{
                        mb: 3,
                        borderRadius: 3,
                        boxShadow: 3,
                    }}
                >
                    <CardContent>
                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            gutterBottom
                        >
                            <Link
                                to={"/goals/" + goal.id}
                                style={{
                                    textDecoration: "none",
                                    color: "inherit",
                                }}
                            >
                                {goal.title}
                            </Link>
                        </Typography>

                        <Chip
                            label={goal.category}
                            sx={{ mb: 2 }}
                        />

                        <Typography sx={{ mb: 1 }}>
                            {t.status}:{" "}
                            {goal.status === "completed"
                                ? t.completed
                                : t.active}
                        </Typography>

                        <Typography sx={{ mb: 1 }}>
                            {goal.progress}/{goal.target}
                        </Typography>

                        <LinearProgress
                            variant="determinate"
                            color="success"
                            value={Math.min(
                                (goal.progress / goal.target) * 100,
                                100
                            )}
                            sx={{
                                height: 10,
                                borderRadius: 5,
                                mt: 2,
                                mb: 2,
                            }}
                        />

                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={2}
                            sx={{ mt: 2 }}
                        >
                            <Button
                                variant="contained"
                                onClick={() =>
                                    addProgress(goal.id)
                                }
                            >
                                + {t.progress}
                            </Button>

                            <Button
                                variant="outlined"
                                onClick={() =>
                                    editGoal(goal.id)
                                }
                            >
                                {t.edit}
                            </Button>

                            <Button
                                color="error"
                                variant="contained"
                                onClick={() =>
                                    deleteGoal(goal.id)
                                }
                            >
                                {t.delete}
                            </Button>
                        </Stack>
                    </CardContent>
                </Card>
            ))}
        </>
    );
}