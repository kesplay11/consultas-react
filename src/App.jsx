import { useState } from 'react'
import './App.css'
import FormAutor from "./components/FormAutor";
import ListAutor from "./components/ListAutor"

function App() {
  

  const [id, setID] = useState(0)
  const [personas, setAutor] = useState([]);
  const [libros, setLibros] = useState([]);
  const [showForm,setShowForm] = useState(true)

    const guardarLibro = (libro) =>{
    const libroNuevo = [...libros];
    libroNuevo.push({...libro, id});
    console.log(libroNuevo)
    setLibros(libroNuevo);
    setID(id + 1);
  }

  const guardarPersona = (persona) =>{
    const personasNuevo = [...personas];
    personasNuevo.push({...persona, id});
    console.log(personasNuevo)
    setAutor(personasNuevo);
    setID(id + 1);
  }

  const eliminarPersona = (personaId) => {
    const personasNuevo = [...personas];
    const pos = personasNuevo.findIndex((persona) => persona.id === personaId);
    personasNuevo.splice(pos, 1);
    setAutor(personasNuevo);
  }
  
    const eliminarLibro = (libroId) => {
    const libroNuevo = [...libros];
    const posl = libroNuevo.findIndex((libro) => libro.id === libroId);
    libroNuevo.splice(posl, 1);
    setLibros(libroNuevo);
  }
  return (
      
      <div className='App'>
        {showForm &&
          <FormAutor
            guardarPersona={(persona => guardarPersona(persona))}
          />
        }
        <ListAutor
        showForm={showForm}
        ocultarForm={() => setShowForm(!showForm)}
        personas={personas}
        eliminarPersona={(personaId) => eliminarPersona(personaId)}
        />
      </div>
    
  )
}

export default App
