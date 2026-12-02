import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DUMMY_ALBUM_DETAIL } from "../assets/assets";

const AlbumDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [activePhoto, setActivePhoto] = useState(null);
  const [isAddPhotosModalOpen, setIsAddPhotosModalOpen] = useState(false);

  const fetchAlbum = async () => {
    setTimeout(() => {
      setAlbum(DUMMY_ALBUM_DETAIL);
    }, 500);
  };

  return <div>AlbumDetailPage</div>;
};

export default AlbumDetailPage;
