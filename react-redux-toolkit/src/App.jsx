import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  reset,
  incrementByAmount,
} from "./features/counter/counterSlice";
import { useState } from "react";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(0);

  function handleInc() {
    dispatch(increment());
  }

  function handleDec() {
    dispatch(decrement());
  }

  function handleReset() {
    dispatch(reset());
  }

  function handleByAmount() {
    dispatch(incrementByAmount(Number(amount)));
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-96 text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Redux Toolkit Counter
        </h1>

        <p className="text-5xl font-bold text-blue-600 mb-6">
          {count}
        </p>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={handleDec}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg text-xl font-semibold"
          >
            -
          </button>

          <button
            onClick={handleInc}
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg text-xl font-semibold"
          >
            +
          </button>
        </div>

        <button
          onClick={handleReset}
          className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-2 rounded-lg mb-6"
        >
          Reset
        </button>

        <div className="space-y-3">
          <input
            type="number"
            value={amount}
            placeholder="Enter Value"
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleByAmount}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium"
          >
            Increment By Value
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;