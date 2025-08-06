
import useAutor from "../hooks/useAutor"

export default function Formulario({guardarPersona}){

    const [datos,setDato,limpiarForm] = useAutor();
    //setDato(campo,valor)
    const mostrarValores = (e) =>{
        e.preventDefault();
        if ( !datos.nombres || !datos.apellidos  ){
            alert("Faltan campos para completar, porfavor complete todos");
        } else {
            const persona = datos;
            console.log(persona);
            guardarPersona(datos);
            limpiarForm();
        }
        
    }
    return (
        <div className='Panel' style={{backgroundColor:"lightblue"}}>

            <form className="Formulario">
                <input 
                type="text" 
                placeholder="Nombres" 
                value={datos.nombres} 
                onChange={(e)=> setDato("nombres",e.target.value)} />
                <input 
                type="text" 
                placeholder="Apellidos" 
                value={datos.apellidos} 
                onChange={(e)=> setDato("apellidos",e.target.value)} />
                
                <button 
                type="submit"
                onClick={(e) => mostrarValores(e)}
                >Guardar</button>
            </form>
        </div>
    )
}