import { useEffect } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { TaskStats } from "./components/TaskStats";
import { TodoList } from "./components/TodoList";
import { Counter } from "./components/Counter";
import { useAppSelector } from "./store/hooks";
import { selectAllTasks } from "./store/slices/tasksSlice";
import styles from "./App.module.css";

export function App() {
  const tasks = useAppSelector(selectAllTasks);
  const activeCount = tasks.filter((task) => !task.completed).length;

  useEffect(() => {
    document.title =
      activeCount > 0
        ? `(${activeCount}) Завдань залишилось | Task List`
        : "Всі справи виконано! 🎉 | Task List";
  }, [activeCount]);

  return (
    <main className={styles.container}>
      <Header />
      <TaskForm />
      <TaskStats />
      <TodoList />
      <Counter />
    </main>
  );
}

export default App;
