import { useContext } from "react";
import { GoalContext } from "../context/GoalContext";
import Navbar from "../components/Navbar";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";

export default function Goals() {
    const { goals, setGoals, xp, setXp, streak, setStreak, lastActivity, setLastActivity } = useContext(GoalContext);

    const { language } = useContext(LanguageContext);
    const t = translations[language];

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

    return (
        <>
            <Navbar />

            <h1>{t.goals}</h1>

            {goals.map((goal) => (
                <div
                    key={goal.id}
                    style={{
                        border: "1px solid gray",
                        padding: "10px",
                        margin: "10px",
                    }}
                >
                    <h3>{goal.title}</h3>

                    <p>{goal.category}</p>
                    <p>{t.status}:{""}{goal.status === "completed" ? t.completed : t.active}</p>

                    <p>{goal.progress}%</p>
                    <p>
                        {goal.progress}/{goal.target}
                    </p>
                    <div
                        style={{
                            width: "100%",
                            height: "20px",
                            background: "#ddd",
                            borderRadius: "10px",
                            marginTop: "10px",
                        }}
                    >
                        <div
                            style={{
                                width: `${Math.min((goal.progress / goal.target) * 100, 100)}%`,
                                height: "100%",
                                background: "green",
                                borderRadius: "10px",
                                overflow: "hidden",
                            }}
                        />
                    </div>

                    <button onClick={() => deleteGoal(goal.id)}>
                        {t.delete}
                    </button>
                    <button onClick={() => addProgress(goal.id)}>
                        + {t.progress}
                    </button>
                    <button onClick={() => editGoal(goal.id)}>
                        {t.edit}
                    </button>

                </div>
            ))}
        </>
    );
}