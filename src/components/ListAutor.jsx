function Tarjeta({nombres, apellidos, eliminar}){
    return(
        <div className="Tarjeta"
            // style={lightblue}
        >
            <button className="Eliminar"
            onClick={() => eliminar()}
            >X</button>
            <span>nombres: {nombres}</span>
            <span>apellido: {apellidos}</span>
        </div>
    )
}

export default function Listado ({personas, eliminarPersona, ocultarForm,showForm}){
    return(
        <div className='Panel' style={{backgroundColor:"lightyellow"}}>
            <h3>Personas</h3>

            <button onClick={() => ocultarForm()}>
                {showForm?"Ocultar Formulario":"mostrar formulario"}
            </button>
            <div className="Listado">
                
                {personas.map((persona, index)=>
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