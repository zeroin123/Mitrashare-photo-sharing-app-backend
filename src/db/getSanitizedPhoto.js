import {getPhoto} from './getPhoto.js'

export const getSanitizedPhoto = async(photoId)=>{
    const photo = await getPhoto(photoId)
    delete photo.sharedWith;
    return photo;
}