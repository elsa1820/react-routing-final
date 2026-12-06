import { useState, useEffect } from "react";

function Home() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState(
    "Welcome to my React Student Portal!"
  );

  useEffect(() => {
    document.title = "Home | Student Portal";

    console.log("Home component mounted");

    return () => {
      console.log("Home component unmounted");
    };
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h1>Welcome to Student Portal</h1>

        <p>{message}</p>

        <button
          onClick={() =>
            setMessage("Thank you for visiting my React application!")
          }
        >
          Change Message
        </button>

        <div className="counter">
          <h2>React State Counter</h2>

          <h1>{count}</h1>

          <button onClick={() => setCount(count + 1)}>
            Increase
          </button>

          <button onClick={() => setCount(count - 1)}>
            Decrease
          </button>

          <button onClick={() => setCount(0)}>
            Reset
          </button>
        </div>

        <div className="info">
          <h3>What is React?</h3>
          <p>
            React is a JavaScript library used to build
            interactive user interfaces.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;