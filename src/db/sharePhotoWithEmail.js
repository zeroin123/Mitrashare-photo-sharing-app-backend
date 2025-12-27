import Photos from '../models/Photos.js'
import Users from '../models/Users.js'

export const sharePhotoWithEmail = async (photoId,email)=>{
    const user = await Users.findOne({email});
    if(user){
        await Photos.updateOne({
            _id:photoId
        }, {$addToSet: {sharedWith: user.id}})
    }
}