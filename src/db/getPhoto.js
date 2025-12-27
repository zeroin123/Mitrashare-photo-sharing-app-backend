
import Photos from '../models/Photos.js'

export const getPhoto = async (photoId) =>{
    const photo = await Photos.findOne({_id:photoId})
    return photo;
}