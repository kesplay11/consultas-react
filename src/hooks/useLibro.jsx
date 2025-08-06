import { useState } from "react";
//los hoks no tienen renderizado
//podremos trabjar con lalves cuando no s iteresa los nombres de las varibales y ocrchetes cuando no importa las posiciones de las variables
export default function useLibro(){
    const [titulos, setTitulos] = useState("");
    const [isbn, setIsbn] = useState("");
    const [genero, setGenero] = useState("no definido");
    const [sinopsis, setSinopsis] = useState("");
    const [libAutor, setLibAutor] = useState("");

    
    const setDato = (campo, valor) => {
        switch (campo){
            case "titulos":
                setTitulos(valor);
                break;
            case "isbn":
                setIsbn(valor);
                break;
            case "genero":
                setGenero(valor);
                break;
            case "sinopsis":
                setSinopsis(valor);
                break;
            case "libAutor":
                setLibAutor(valor);
                break;
            default:
            break;
        }
    }

    function limpiarForm(){
        setDato("titulos","")
        setDato("isbn","")
        setDato("genero","")
        setDato("sinopsis","")
        setDato("libAutor","")
    }

    return[{titulos,isbn,genero,sinopsis,libAutor}, setDato ,limpiarForm]
}