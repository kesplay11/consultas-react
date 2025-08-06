import { useState } from "react";
//los hoks no tienen renderizado
//podremos trabjar con lalves cuando no s iteresa los nombres de las varibales y ocrchetes cuando no importa las posiciones de las variables
export default function useAutor(){
    const [nombres, setNombres] = useState("");
    const [apellidos, setApellidos] = useState("");
    
    const setDato = (campo, valor) => {
        switch (campo){
            case "nombres":
                setNombres(valor);
                break;
            case "apellidos":
                setApellidos(valor);
                break;
            default:
            break;
        }
    }

    function limpiarForm(){
        setDato("nombres","")
        setDato("apellidos","")
    }

    return[{nombres,apellidos}, setDato ,limpiarForm]
}