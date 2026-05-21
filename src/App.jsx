import { useState } from 'react'
import './App.css'

const student = {
  name: "Duc Binh",
  id: "HE204202",
  class: "SE2004-NJ",
  major: "Software Engineering", 
}

const hobbies = ["Drawing", "Play games", "Listen to Music"]

function App() {

const [isOnline, setIsOnline] = useState(true);
const [isDarkMode, setIsDarkMode] = useState(false);
const [likes, setLikes] = useState(0);

  return (
    <>
      <div className={isDarkMode ? "dark-background" : "light-background"}>
        <img src="./src/assets/profile.png" alt="profileAvatar.png" className="pfpAvatar"/>
        <h1>{student.name}</h1>
        <p>Student ID: {student.id}</p>      
        <p>Class: {student.class}</p>
        <p>Major: {student.major}</p>

        <h2> Hobbies: </h2>
        <ul className="hobbies">
          {hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>

        <p>Status: <strong>{isOnline ? "Online" : "Offline"}</strong></p>

        <button onClick={ () => setIsOnline(!(isOnline))}>Status </button>
        <button onClick={() => setIsDarkMode(!isDarkMode)}> {isDarkMode ? "Light" : "Dark"} Mode </button>
        <br />
        <button onClick={() => setLikes(likes + 1)}>Like</button>
        <br />
        <p id="likeBtn">Like: {likes} </p>
      </div>
      
    </>
  )
}

export default App
