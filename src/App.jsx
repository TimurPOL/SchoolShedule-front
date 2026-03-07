import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TeacherList from './component/teacher/TeacherList.jsx'
import {teacherTable} from '../../Backend/DB/TeacherTable.js'
function App() {
  const [count, setCount] = useState(0)

  return (

  <div >
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Online Diary
      </h1>

      <p style={{ marginBottom: "20px", fontSize: "18px" }}>
        Welcome to the school management system
      </p>

      <button
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "black",
          color: "white"
        }}
      >
        Login
      </button>
       <TeacherList teachers={teacherTable}/>
    </div>
  );
       
}

export default App;
