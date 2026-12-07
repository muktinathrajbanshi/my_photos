import { useEffect, useState } from "react";
import { DUMMY_MEDIA } from "../assets/assets";

const TrashPage = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrash = async () => {
    setTimeout(() => {
      setPhotos(DUMMY_MEDIA);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {}, [fetchTrash()]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div></div>
    </div>
  );
};

export default TrashPage;
