import { useState, useContext } from "react";
import { GoalContext } from "../context/GoalContext";
import Navbar from "../components/Navbar";
import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../locales/translations";

export default function NewGoal() {
    const { goals, setGoals } = useContext(GoalContext);
    const { language } = useContext(LanguageContext);
    const t = translations[language];

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newGoal = {
            id: Date.now(),
            title,
            category,
            progress: 0,
            target: 30,
            status: "active",
        };
        setGoals([...goals, newGoal]);

        setTitle("");
        setCategory("");
    };

    return (
        <>
            <Navbar />

            <h1>{t.newGoal}</h1>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Goal title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <button type="submit">{t.createGoal}</button>
            </form>
        </>
    );
}