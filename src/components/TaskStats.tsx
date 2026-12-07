// src/components/TaskStats.tsx
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  selectAllTasks,
  selectTasksFilter,
  setFilter,
} from "../store/slices/tasksSlice";
import styles from "./Counter.module.css";

export function TaskStats() {
  const tasks = useAppSelector(selectAllTasks);
  const currentFilter = useAppSelector(selectTasksFilter);
  const dispatch = useAppDispatch();
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = Math.max(0, total - completed);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className={styles.counter} aria-label="Статистика завдань та фільтри">
      <div className={styles.grid}>
        <button
          type="button"
          className={`${styles.card} ${styles.total} ${
            currentFilter === "all" ? styles.selected : ""
          }`}
          aria-pressed={currentFilter === "all"}
          onClick={() => dispatch(setFilter("all"))}
          title="Показати всі завдання"
        >
          <span className={styles.label}>Всього</span>
          <span className={styles.value}>{total}</span>
        </button>

        <button
          type="button"
          className={`${styles.card} ${styles.active} ${
            currentFilter === "active" ? styles.selected : ""
          }`}
          aria-pressed={currentFilter === "active"}
          onClick={() => dispatch(setFilter("active"))}
          title="Показати тільки активні"
        >
          <span className={styles.label}>В процесі</span>
          <span className={styles.value}>{active}</span>
        </button>

        <button
          type="button"
          className={`${styles.card} ${styles.completed} ${
            currentFilter === "completed" ? styles.selected : ""
          }`}
          aria-pressed={currentFilter === "completed"}
          onClick={() => dispatch(setFilter("completed"))}
          title="Показати тільки виконані"
        >
          <span className={styles.label}>Виконано</span>
          <span className={styles.value}>{completed}</span>
        </button>
      </div>

      <div className={styles.progress}>
        <div className={styles.progressInfo}>
          <span className={styles.progressLabel}>Прогрес виконання</span>
          <span className={styles.progressValue}>{percentage}%</span>
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}
