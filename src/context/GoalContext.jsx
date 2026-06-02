import { createContext, useState, useEffect } from "react";

export const GoalContext = createContext();

export default function GoalProvider({ children }) {
    const [goals, setGoals] = useState(() => {
        const savedGoals = localStorage.getItem("goals");
        return savedGoals ? JSON.parse(savedGoals) : [];
    });
    const [xp, setXp] = useState(() => {
        const savedXp = localStorage.getItem("xp");
        return savedXp ? JSON.parse(savedXp) : 0;
    });

    const [streak, setStreak] = useState(() => {
        const savedStreak =
            localStorage.getItem("streak");

        return savedStreak
            ? JSON.parse(savedStreak)
            : 0;
    });

    const [lastActivity, setLastActivity] =
        useState(() => {
            return (
                localStorage.getItem(
                    "lastActivity"
                ) || null
            );
        });

    useEffect(() => {
        localStorage.setItem("goals", JSON.stringify(goals));
    }, [goals]);

    useEffect(() => {
        localStorage.setItem("xp", JSON.stringify(xp));
    }, [xp]);

    useEffect(() => {
        localStorage.setItem(
            "streak",
            JSON.stringify(streak)
        );
    }, [streak]);

    useEffect(() => {
        localStorage.setItem(
            "lastActivity",
            lastActivity
        );
    }, [lastActivity]);

    return (
        <GoalContext.Provider value={{ goals, setGoals, xp, setXp, streak, setStreak }}>
            {children}
        </GoalContext.Provider>
    );
}