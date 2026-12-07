import { useAppDispatch } from "../store/hooks";
import { deleteTask, toggleTask } from "../store/slices/tasksSlice";
import type { Task, Priority } from "../types";
import styles from "./TodoItem.module.css";

interface TodoItemProps {
  task: Task;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низький",
  normal: "Звичайний",
  high: "Високий",
};

const PRIORITY_BADGE_CLASSES: Record<Priority, string> = {
  low: styles.badgeLow,
  normal: styles.badgeNormal,
  high: styles.badgeHigh,
};

const TODAY_STRING = new Date().toISOString().slice(0, 10);

export function TodoItem({ task }: TodoItemProps) {
  const dispatch = useAppDispatch();
  const isOverdue = Boolean(
    !task.completed && (task.isOverdue || (task.date && task.date < TODAY_STRING)),
  );

  const itemClasses = [
    styles.item,
    styles[task.priority],
    task.completed ? styles.completed : "",
    isOverdue ? styles.overdue : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={itemClasses}>
      <label
        className={styles.checkboxLabel}
        title={task.completed ? "Позначити як невиконане" : "Позначити як виконане"}
      >
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={task.completed}
          aria-label={`Позначити "${task.text}" як ${
            task.completed ? "невиконане" : "виконане"
          }`}
          onChange={() => dispatch(toggleTask(task.id))}
        />
      </label>

      <div className={styles.content}>
        <p className={styles.text}>{task.text}</p>
        <div className={styles.meta}>
          <span className={`${styles.badge} ${PRIORITY_BADGE_CLASSES[task.priority]}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
          {task.date && (
            <span
              className={`${styles.date} ${isOverdue ? styles.dateOverdue : ""}`}
            >
              📅 {task.date}
              {isOverdue && (
                <span className={styles.overdueAlert}>⚠️ Прострочено</span>
              )}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        className={styles.deleteBtn}
        title="Видалити завдання"
        aria-label={`Видалити завдання "${task.text}"`}
        onClick={() => dispatch(deleteTask(task.id))}
      >
        🗑️
      </button>
    </li>
  );
}
