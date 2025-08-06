import useLibro from "../hooks/useLibro"

export default function FormularioLibro({guardarLibro}){

    const [datos,setDato,limpiarForm] = useLibro();
    //setDato(campo,valor)
    const mostrarValores = (e) =>{
        e.preventDefault();
        if ( !datos.nombres || !datos.apellidos  ){
            alert("Faltan campos para completar, porfavor complete todos");
        } else {
            const libro = datos;
            console.log(libro);
            guardarLibro(datos);
            limpiarForm();
        }
        
    }
    return (
        <div className='Panel' style={{backgroundColor:"lightblue"}}>

            <form className="Formulario">
                <input 
                type="text" 
                placeholder="Titulo" 
                value={datos.nombres} 
                onChange={(e)=> setDato("titulos",e.target.value)} />
                <input 
                type="text" 
                placeholder="ISBN" 
                value={datos.apellidos} 
                onChange={(e)=> setDato("isbn",e.target.value)} />
                <input 
                type="text" 
                placeholder="genero" 
                value={datos.apellidos} 
                onChange={(e)=> setDato("genero",e.target.value)} />
                <input 
                type="text" 
                placeholder="sinopsis" 
                value={datos.apellidos} 
                onChange={(e)=> setDato("sinopsis",e.target.value)} />
                <input 
                type="text" 
                placeholder="autor del libro" 
                value={datos.apellidos} 
                onChange={(e)=> setDato("autLibro",e.target.value)} />
                <button 
                type="submit"
                onClick={(e) => mostrarValores(e)}
                >Guardar</button>
            </form>
        </div>
    )
}