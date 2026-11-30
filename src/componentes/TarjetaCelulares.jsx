import { useState } from "react";


function TarjetaCelulares(props){

    const [like, setLike] = useState(false);

    const [contador, setContador] = useState(0);
    
    function cambiarEstado(){
        setLike(!like)
    }

    function sumarContador(){
        setContador(contador+1)
    }

    function restarContador(){
        setContador(contador-100)
    }

    return(
        <section className="card" style={{maxWidth:"320px"}}>
  <img src="..." className="card-img-top" alt="..."/>
  <div className="card-body">
    <h4 className="card-title">{props.nombrecelular}</h4>
    <p className="card-text">{props.descripcioncelular}</p>


    <a href="#" className="btn-solid theme-primary" onClick={cambiarEstado}>{like?"No me gusta":"Me gusta"}</a>

    <a href="#" className="btn-solid theme-primary" onClick={sumarContador}>Sumar</a>
    
    <a href="#" className="btn-solid theme-primary" onClick={restarContador}>Restar</a>

    <p>Contador: {contador}</p>
    
  </div>
</section>
    )
}

export default TarjetaCelulares;