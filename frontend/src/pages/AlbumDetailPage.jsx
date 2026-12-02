import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const AlbumDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [album, setAlbum] = useState(null);

  return <div>AlbumDetailPage</div>;
};

export default AlbumDetailPage;
