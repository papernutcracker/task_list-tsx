import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  decrementCounter,
  incrementCounter,
} from "../store/slices/counterSlice";

export function Counter() {
  const count = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch();

  return (
    <section className="simple-counter" aria-label="Лічильник">
      <h2 className="simple-counter__title">Лічильник</h2>
      <p className="simple-counter__value">{count}</p>

      <div className="simple-counter__buttons">
        <button type="button" className="simple-counter__btn simple-counter__btn--plus" onClick={() => dispatch(incrementCounter(1))}>+1</button>
        <button type="button" className="simple-counter__btn simple-counter__btn--minus" onClick={() => dispatch(decrementCounter(1))}>-1</button>
        <button type="button" className="simple-counter__btn simple-counter__btn--plus" onClick={() => dispatch(incrementCounter(2))}>+2</button>
        <button type="button" className="simple-counter__btn simple-counter__btn--minus" onClick={() => dispatch(decrementCounter(2))}>-2</button>
        <button type="button" className="simple-counter__btn simple-counter__btn--plus" onClick={() => dispatch(incrementCounter(3))}>+3</button>
        <button type="button" className="simple-counter__btn simple-counter__btn--minus" onClick={() => dispatch(decrementCounter(3))}>-3</button>
      </div>
    </section>
  );
}
