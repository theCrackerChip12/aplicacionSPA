import "./estilos/Carta1.css";

function Carta(props){
    return(
        <div className="contenedor-carta">
            <div className="carta-contenido">
                <h1>{props.titulo}</h1>
                <p>{props.descripcion}</p>
            </div>
            {/* Imagen de la carta */}
            <div className="carta-imagen">
                <img src={props.imagen} alt="imagen de prueba" />
            </div>
        </div>
    )
}
export default Carta;