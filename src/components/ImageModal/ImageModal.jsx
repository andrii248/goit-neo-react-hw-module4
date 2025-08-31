import ReactModal from "react-modal";
import css from "./ImageModal.module.css";

ReactModal.setAppElement("#root");

export default function ImageModal({ isOpen, onRequestClose, image }) {
  if (!image) return null;

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      className={css.modalContent}
      overlayClassName={css.overlay}
      shouldCloseOnEsc={true}
    >
      <img
        className={css.modalImage}
        src={image.urls.regular}
        alt={image.alt_description || "Image"}
      />
      <div className={css.info}>
        {image.alt_description && (
          <p>
            <strong>Description:</strong> {image.alt_description}
          </p>
        )}
        {image.user?.name && (
          <p>
            <strong>Author:</strong> {image.user.name}
          </p>
        )}
        {image.likes !== undefined && (
          <p>
            <strong>Likes:</strong> {image.likes}
          </p>
        )}
        {image.created_at && (
          <p>
            <strong>Created:</strong>{" "}
            {new Date(image.created_at).toLocaleDateString()}
          </p>
        )}
      </div>
    </ReactModal>
  );
}
