function Modal(props){
    return(
        <>
        
        <button type="button" className="btn-solid theme-primary" commandfor={props.id} command="show-modal">
  {props.textoBoton}
</button>

<dialog className="dialog" id={props.id} aria-labelledby="invokerDialogLabel">
  <div className="dialog-header">
    <h1 className="dialog-title" id="invokerDialogLabel">{props.tituloModal}</h1>
    <button type="button" className="btn-close" commandfor={props.id} command="close" aria-label="Close"></button>
  </div>
  <div className="dialog-body">
    {props.descripcionModal}
  </div>

  <div className="dialog-footer">
    <button type="button" className="btn-solid theme-secondary" commandfor={props.id} command="close">Close</button>
  </div>
</dialog>
        </>
    )
}

export default Modal;