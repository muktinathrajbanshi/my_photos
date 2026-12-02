import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AlbumDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [activePhoto, setActivePhoto] = useState(null);
  const [isAddPhotosModalOpen, setIsAddPhotosModalOpen] = useState(false);

  return <div>AlbumDetailPage</div>;
};

export default AlbumDetailPage;
