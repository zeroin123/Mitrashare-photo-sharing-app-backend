import {getPhoto} from './getPhoto.js'

export const getUserOwnsPhoto = async(userId,photoId)=>{
    const photo = await getPhoto(photoId);
    return photo.ownerId === userId;
}