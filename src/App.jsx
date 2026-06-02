import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Goals from "./pages/Goals";
import NewGoal from "./pages/NewGoal";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import GoalDetails from "./pages/GoalDetails";
import "./App.css";


function App() {


  return (

    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/goals" element={<Goals />} />
      <Route path="/goals/new" element={<NewGoal />} />
      <Route path="/goals/:id" element={<GoalDetails />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/goals/:id" element={<GoalDetails />} />
    </Routes>
  );
}

export default App;