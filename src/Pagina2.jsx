import Carrusel from "./componentes/Carrusel";
import Modal from "./componentes/Modal";

function Componentes(){
    return(
        <div>
            <h1>Componentes</h1>
            {/* Carrusel */}
            <Carrusel/>
            {/* modal */}
            <Modal textoBoton="Boton 1" tituloModal="Titulo 1" descripcionModal="Descripcion 1" id="btn1"/>
            <Modal textoBoton="Boton 2" tituloModal="Titulo 2" descripcionModal="Descripcion 2" id="btn2"/>
            <Modal textoBoton="Boton 3" tituloModal="Titulo 3" descripcionModal="Descripcion 3" id="btn3"/>
        </div>
    )
}

export default Componentes;