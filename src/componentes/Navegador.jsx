import { Link } from "react-router-dom";

function Navegador(){
    return(
      <div>
        <Link to={"/"}>Inicio</Link>
        <Link to={"/componentes"}>Componentes</Link>
        <Link to={"/celulares"}>Celulares</Link>
        <Link to={"/pagina"}>Pagina</Link>
      </div>
    )
}

export default Navegador;