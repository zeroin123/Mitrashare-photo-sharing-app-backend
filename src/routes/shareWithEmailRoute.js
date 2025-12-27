import {
    getPopulatedPhoto,
    getUserOwnsPhoto,
    sharePhotoWithEmail
} from '../db/index.js'

export const shareWithEmailRoute = {
    method:'post',
    path:'/photos/:id/share',
    handler: async(req,res) =>{
        const user = req.user;
        const {id:photoId} = req.params;
        const {email} = req.body;

        const userIsOwner = await getUserOwnsPhoto(user.uid,photoId)

        if(userIsOwner){
            await sharePhotoWithEmail(photoId,email)
            const updatedPhoto = await getPopulatedPhoto(photoId);
            res.status(200).json(updatedPhoto);
        }else{
            res.status(401).json({message:'Only the photo owner can share a photo'})
        }
    }
}