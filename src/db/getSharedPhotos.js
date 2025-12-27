import Photos from '../models/Photos.js';

export const getSharedPhotos = async (userId) => {
    const photos = await Photos.find({ sharedWith: userId });
    return photos;
}