export function sidebarModel({onClose}) {
    return (
    <div className="sidebar-modal" onClick={onClose}>
      <div className="sidebar-modal-content" 
      onClick={(e) => e.stopPropagation()}
      >
        <header className="sidebar-modal-content-header">
          <button onClick={onClose}>✕</button>
        </header>
        <div className="sidebar-modal-content-body">
          <img 
            src="https://i.pravatar.cc/40" 
            alt="avatar" 
            className="sidebar-modal-content-body-avatar"
          />
          <textarea placeholder="¿Qué está pasando?" />
        </div>
        <footer className="sidebar-modal-content-footer">
          <button className="sidebar-modal-cotent-footer-post">Publicar</button>
        </footer>
      </div>
    </div>
    );
}