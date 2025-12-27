import Photos from '../models/Photos.js';

export async function getMyPhotos(userId) {
    const photos = await Photos.find({ ownerId: userId });
    return photos;
}