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
      <div className="modal-box-xl">
        {/* Header  */}
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="font-medium text-slate-800 text-base">
              Add Photos to Album
            </h3>
          </div>
          <button></button>
        </div>
      </div>
    </div>
  );
};

export default AddPhotosModal;
