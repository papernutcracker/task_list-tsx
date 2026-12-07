import { useAppSelector } from "../store/hooks";
import {
  selectFilteredTasks,
  selectTasksFilter,
} from "../store/slices/tasksSlice";
import type { FilterStatus } from "../types";
import { TodoItem } from "./TodoItem";
import styles from "./TodoList.module.css";

const EMPTY_MESSAGES: Record<
  FilterStatus,
  { icon: string; title: string; subtitle: string }
> = {
  all: {
    icon: "✨",
    title: "Список завдань порожній",
    subtitle: "Додайте нове завдання вище, щоб розпочати свій продуктивний день!",
  },
  active: {
    icon: "🎉",
    title: "Немає активних завдань",
    subtitle: "Усі завдання виконано або додайте нове завдання у формі вище.",
  },
  completed: {
    icon: "📝",
    title: "Ще немає виконаних завдань",
    subtitle: "Позначте завдання виконаним, і воно з'явиться у цьому фільтрі.",
  },
};

export function TodoList() {
  const tasks = useAppSelector(selectFilteredTasks);
  const currentFilter = useAppSelector(selectTasksFilter);

  if (tasks.length === 0) {
    const emptyState = EMPTY_MESSAGES[currentFilter];

    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>{emptyState.icon}</div>
        <h3 className={styles.emptyTitle}>{emptyState.title}</h3>
        <p className={styles.emptySubtitle}>{emptyState.subtitle}</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
