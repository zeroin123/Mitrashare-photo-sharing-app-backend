import Photos from '../models/Photos.js';

export const addNewPhoto = async (url, title, ownerId) => {
  return await Photos.create({
    url,
    title,
    ownerId,
    sharedWith: [],
  });
};
