import TarjetaCelulares from "./componentes/TarjetaCelulares";

function Celulares(){
    return(
        <main>
            <TarjetaCelulares nombrecelular="Xiaomi 18 PRO" descripcioncelular="si" descripcionboton="Like"/>
            <TarjetaCelulares nombrecelular="Iphone 18 PRO" descripcioncelular="si" descripcionboton="Like"/>
            <TarjetaCelulares nombrecelular="Samsung S25" descripcioncelular="si" descripcionboton="Like"/>
        </main>
    )
}

export default Celulares;