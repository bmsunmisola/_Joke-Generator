import React, { useState, useEffect } from "react";
import "../styles/ChuckNorrisJokeGenerator.css"; 

const ChuckNorrisJokeGenerator = () => {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);
  const [isLightMode, setIsLightMode] = useState(() => {
    
    return localStorage.getItem("theme") === "light";
  });

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.chucknorris.io/jokes/random");
      const data = await response.json();
      setJoke(data.value);
    } catch (error) {
      console.error("Error fetching joke:", error);
      setJoke("Oops! Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    const newTheme = !isLightMode;
    setIsLightMode(newTheme);
    document.body.classList.toggle("light-mode", newTheme);
    localStorage.setItem("theme", newTheme ? "light" : "dark");
  };

  useEffect(() => {
    document.body.classList.toggle("light-mode", isLightMode);
    fetchJoke();
  }, []);

  return (
    <>
      <button className="toggle-mode" onClick={toggleTheme}>
        {isLightMode ? "🌙 Dark" : "☀️ Light"}
      </button>

      <div className="joke-container">
        <h1 className="title">Chuck Norris Joke Generator</h1>
        {loading ? (
          <p className="loading">Loading...</p>
        ) : (
          <p className="joke">{joke}</p>
        )}
        <button className="button" onClick={fetchJoke}>
          Get Another Joke
        </button>
      </div>
    </>
  );
};

export default ChuckNorrisJokeGenerator;
