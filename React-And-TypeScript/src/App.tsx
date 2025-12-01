import Header from "./components/Header.tsx";
import goalsImg from "./assets/goals.jpg"
import CourseGoals from "./components/CourseGoals.tsx";
import { useState } from "react";
import NewGoal from "./components/NewGoals.tsx";

function APP() {
  const [goals, setGoals] = useState([
    {
          id: 1, title: "Learn Ts", description: "Learn Ts from the ground up"
        },
        {
          id: 2, title: "Practice Ts", description: "Practice working with TypeScript!."
        },
  ]);
  const handleDeleteGoal = (id: number) => {
    setGoals((prevGoals) => prevGoals.filter((g) => g.id !== id))
  };

  function handleAddGoal(text: string, summary: string) {
    setGoals((prevGoals) => prevGoals.concat({id: Math.random(), title: text, description: summary}))
  };

  return (
    <main>
      <Header image={{src: goalsImg, alt: "A list of goals"}}>
        <h1>Your Course Goals</h1>
      </Header>
      <NewGoal onAdd={handleAddGoal} />
      <CourseGoals goals={goals} onDelete={handleDeleteGoal} />
    </main>
  )
}
export default APP;
