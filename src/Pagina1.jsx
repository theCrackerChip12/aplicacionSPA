import Carta from "./Carta.jsx";

export default function Inicio (){
    return(
        <div>
            <Carta titulo="Carta 1" descripcion="Descripcion 1" imagen="favicon.svg"/>
            <Carta titulo="Carta 2" descripcion="Descripcion 2" imagen="favicon.svg"/>
            <Carta titulo="Carta 3" descripcion="Descripcion 3" imagen="favicon.svg"/>
            <Carta titulo="Carta 4" descripcion="Descripcion 4" imagen="pinguino.jpg"/>

            <h4>Hola mundo pero desde el pie de pagina</h4>
        </div>
    )
}