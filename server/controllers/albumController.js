import { Album } from "../models/Album.js";

export const createAlbum = async (req, res) => {
  try {
    const { title, description, photoIds } = req.body;
    if (!title || !title.trim()) {
      res.status(400).json({ message: "Album title is required" });
      return;
    }

    const validPhotos = Array.isArray(photoIds) ? photoIds : [];

    const album = await Album.create({
      title: title.trim(),
      description: description || "",
      owner: req.user?.id,
      photos: validPhotos,
    });

    const populated = await Album.findById(album._id)
      .populate("owner", "name email")
      .populate({
        path: "photos",
        match: { isTrash: false },
        select: "thumbnailUrl url mediaType title",
      });

    res.status(201).json({ album: populated || album });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Failed to create album" });
  }
};

export const getMyAlbums = async (req, res) => {
  try {
    const album = await Album.find({ owner: req.user?.id })
      .populate({
        path: "photos",
        match: { isTrash: false },
        select: "thumbnailUrl url mediaType title",
      })
      .sort({ updatedAt: -1 });

    res.json({ album });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Failed to fetch album" });
  }
};

export const getAlbumById = async (req, res) => {
  try {
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Failed to fetch albums" });
  }
};

export const addPhotosToAlbum = async (req, res) => {};

export const removePhotoFromAlbum = async (req, res) => {};

export const deleteAlbum = async (req, res) => {};
