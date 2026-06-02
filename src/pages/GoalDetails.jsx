import { useParams } from "react-router-dom";
import { useContext } from "react";
import { GoalContext } from "../context/GoalContext";
import Navbar from "../components/Navbar";

import {
    Container,
    Card,
    CardContent,
    Typography,
    LinearProgress,
    Chip,
} from "@mui/material";

export default function GoalDetails() {
    const { id } = useParams();

    const { goals } = useContext(GoalContext);

    const goal = goals.find(
        (goal) => goal.id === Number(id)
    );

    if (!goal) {
        return (
            <>
                <Navbar />
                <h2>Goal Not Found</h2>
            </>
        );
    }

    const progressPercent = Math.min(
        (goal.progress / goal.target) * 100,
        100
    );

    return (
        <>
            <Navbar />

            <Container maxWidth="md" sx={{ mt: 4 }}>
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
                            gutterBottom
                        >
                            {goal.title}
                        </Typography>

                        <Chip
                            label={goal.category}
                            sx={{ mb: 2 }}
                        />

                        <Typography variant="h6">
                            Status:
                            {" "}
                            {goal.status}
                        </Typography>

                        <Typography
                            sx={{ mt: 2 }}
                        >
                            Progress:
                            {" "}
                            {goal.progress}
                            /
                            {goal.target}
                        </Typography>

                        <LinearProgress
                            variant="determinate"
                            value={progressPercent}
                            sx={{
                                mt: 2,
                                height: 12,
                                borderRadius: 5,
                            }}
                        />

                        <Typography
                            sx={{ mt: 2 }}
                        >
                            {Math.round(progressPercent)}%
                            Complete
                        </Typography>

                    </CardContent>
                </Card>
            </Container>
        </>
    );
}