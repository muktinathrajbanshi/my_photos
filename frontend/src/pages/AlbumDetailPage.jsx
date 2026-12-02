import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AlbumDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [album, setAlbum] = useState(null);
  const [loading, setLoading] = useState(true);

  return <div>AlbumDetailPage</div>;
};

export default AlbumDetailPage;
