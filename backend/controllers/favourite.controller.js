import User from "../models/user.model.js";

export const getFavourites = async (req, res) => {
  const user = await User.findById(req.user.userId);
  res.status(200).json(user.favourites || []);
};

export const addFavourite = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(req.user.userId);
  if (!user.favourites.includes(id)) user.favourites.push(id);
  await user.save();
  res.status(200).json(user.favourites);
};

export const removeFavourite = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(req.user.userId);
  user.favourites = user.favourites.filter((f) => f !== id);
  await user.save();
  res.status(200).json(user.favourites);
};