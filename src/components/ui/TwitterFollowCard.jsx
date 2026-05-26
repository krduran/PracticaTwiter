import { useState } from "react";
import { TwitterFollowCardModal } from "./TwitterFollowCardModal";

export function TwitterFollowCard({
  username,
  name,
  image,
  showFollowButton = true,
  customAction = null,
}) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const text = isFollowing ? "Siguiendo" : "Seguir";
  const buttonClassName = isFollowing
    ? "tw-followCard-buttonSeguir is-following"
    : "tw-followCard-buttonSeguir";

  const handleClick = () => {
    if (isFollowing) {
      setShowModal(true);
    } else {
      setIsFollowing(true);
    }
  };

  return (
    <article className="tw-followCard">
      <header className="tw-followCard-header">
        <img
          className="tw-followCard-avatar"
          alt="Mi Mujer avatar"
          src={image}
        />
        <div className="tw-followCard-info">
          <strong>{name}</strong>
          <span className="tw-followCard-infoUserName">{username}</span>
        </div>
      </header>

      <aside>
        {customAction
          ? customAction
          : showFollowButton && (
              <button className={buttonClassName} onClick={handleClick}>
                <span className="tw-followCard-text">{text}</span>
                <span className="tw-followCard-stopFollow">
                  Dejar de seguir
                </span>
              </button>
            )}
      </aside>
      {showModal && (
        <TwitterFollowCardModal
          username={username}
          onCancel={() => setShowModal(false)}
          onConfirm={() => {
            setIsFollowing(false);
            setShowModal(false);
          }}
        />
      )}
    </article>
  );
}
