import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const App = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count === 10 || count == -5) {
      toast.error("Counter reached its max limit");
    }
  }, [count]);

  const decrement = () => {
    
    if (count == -5) {
      return ;
    }
    else{
        setCount(count - 1);
    }
  };

  const increment = () => {
    if (count == 10) {
      return;
    } else {
      setCount(count + 1);
    }
  };

  return (
    <>
      <div className="bg-black text-white h-screen flex justify-center flex-col items-center text-4xl gap-5">
      <h1>COUNTER </h1>  
     
        <div className="">
          <button
            onClick={decrement}
            className="border rounded-2xl p-5 text-2xl hover:bg-gray-800 transition-all duration-100"
          >
            -
          </button>

          <span className="mx-5">{count}</span>

          <button
            onClick={increment}
            className="border p-5 rounded-2xl text-2xl hover:bg-gray-800 transition-all duration-100"
          >
            +
          </button>
        </div>
        <ToastContainer position="top-center" />
      </div>
    </>
  );
};

export default App;
