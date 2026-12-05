import React from "react";

const AddPhotosModal = ({
  isOpen,
  albumId,
  existingPhotoIds,
  onClose,
  onPhotosAdded,
}) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-box-xl"></div>
    </div>
  );
};

export default AddPhotosModal;
