function Tarjeta({titulos, isbn, genero, sinopsis, autLibro, eliminar}){
    return(
        <div className="Tarjeta"
            // style={lightblue}
        >
            <button className="Eliminar"
            onClick={() => eliminar()}
            >X</button>
            <span>titulo: {titulos}</span>
            <span>isbn: {isbn}</span>
            <span>genero: {genero}</span>
            <span>sinopsis: {sinopsis}</span>
            <span>autor del libro: {autLibro}</span>
        </div>
    )
}

export default function Listado ({libros, eliminarLibro, ocultarForm,showForm}){
    return(
        <div className='Panel' style={{backgroundColor:"lightyellow"}}>
            <h3>Libros</h3>

            <button onClick={() => ocultarForm()}>
                {showForm?"Ocultar Formulario":"mostrar formulario"}
            </button>
            <div className="Listado">
                
                {libros.map((libro, index)=>
                <Tarjeta 
                    key={persona.id}
                    eliminar={() => eliminarPersona(persona.id)}
                    nombres={persona.nombres}
                    apellidos={persona.apellidos}
                    />
                )}
                
            </div>
            
        </div>
    );
}