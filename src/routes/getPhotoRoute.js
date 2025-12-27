import {getPopulatedPhoto,getSanitizedPhoto,getUserOwnsPhoto,getPhotoIsSharedWithUser} from '../db/index.js'

export const getPhotoRoute = {
    method: 'get',
    path: '/photos/:id',
    handler: async (req,res) => {
        const user = req.user;
        const {id:photoId} = req.params;
        const userIsOwner = await getUserOwnsPhoto(user.uid,photoId)
        const IsSharedWithUser = await getPhotoIsSharedWithUser(user.uid,photoId)

        if(userIsOwner){
            const photo = await getPopulatedPhoto(photoId);
            res.status(200).json(photo);
        }else if(IsSharedWithUser){
            const photo = await getSanitizedPhoto(photoId);
            res.status(200).json(photo)
        }else{
            res.status(401).json({message:'User is not allowed to access photo'})
        }
    }
}