import{createPortal} from 'react-dom'
export function TwitterFollowCardModal({onCancel, onConfirm, username}) {
    return createPortal(
        <div className="tw-followCard-modal">
            <div className="tw-followCard-modalContent">
                <strong className="tw-followCard-textModal">¿Dejar de seguir a {username}?</strong>
                <p className="tw-followCard-DescripModal">Sus posts ya no aparecerán en tu Cronología de cuentas que sigues. Podrás seguir viendo su perfil, a menos que sus posts estén protegidos. </p>
                <button  className='tw-followCard-buttonFollowing-modal'
                 onClick={onConfirm}>Dejar de seguir
                 </button>
                <button className='tw-followCard-buttonCancel-modal' 
                onClick={onCancel}>Cancelar
                </button>
            </div>
        </div>,
        document.body
        
    )
}