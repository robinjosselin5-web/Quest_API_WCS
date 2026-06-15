import { useState } from 'react';
import './App.css'
import EmployeeCard from './components/EmployeeCard'

const sampleEmployee = {
  name: {
    first: "Charlie",
    last: "Thompson",
  },
  email: "charlie.thompson@example.com",
  picture: {
    medium: "https://randomuser.me/api/portraits/med/men/40.jpg",
  },
};

function App() {
  // State qui appel l'employé
  const [employee, setEmployee] = useState(sampleEmployee);

  // Fonction flêché qui va récupéré via fetch les données de l'API
  const getEmployee = () => {
    // fetch envoie une requête
    fetch("https://randomuser.me/api?nat=en")
      .then((response) => response.json()) 
      .then((data) => {
        console.log(data);
        setEmployee(data.results[0]); // setEmployee enregistre/met à jour "employee" via data -> données API
      });
  };


  return (
    <>
      <EmployeeCard employee={employee} />
      <button type="button" onClick={getEmployee}>Get employee</button>
    </>
  )
}

export default App
