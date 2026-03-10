import classes from "./Counter.module.css";
import { useSelector, useDispatch } from "react-redux";
import { counterAction } from "../store/counter";

const Counter = () => {
    const dispatch = useDispatch();
    const counter = useSelector((state) => state.counter.counter);
    const show = useSelector((state) => state.counter.showCounter);
    const toggleCounterHandler = () => {
        dispatch(counterAction.toggleCounter());
    };

    const incrementHandler = () => {
        // dispatch({ type: "increment" });
        dispatch(counterAction.increment());
    };

    const decrementHandler = () => {
        // dispatch({ type: "decrement" });
        dispatch(counterAction.decrement());
    };

    const increaseHandler = () => {
        // dispatch({ type: "increase", amount: 5 });
        dispatch(counterAction.increase(10));
    };

    return (
        <main className={classes.counter}>
            <h1>Redux Counter</h1>
            {show && <div className={classes.value}>{counter}</div>}
            <div>
                <button onClick={incrementHandler}> Increment</button>
                <button onClick={increaseHandler}>increse by 5</button>
                <button onClick={decrementHandler}> Decrement</button>
            </div>
            <button onClick={toggleCounterHandler}>Toggle Counter</button>
        </main>
    );
};

export default Counter;
