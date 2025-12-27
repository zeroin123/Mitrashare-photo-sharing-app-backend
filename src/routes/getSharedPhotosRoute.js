import {getSharedPhotos} from '../db/index.js'

export const getSharedPhotosRoute = {
    method: 'get',
    path: '/shared-photos',
    handler: async (req, res) => {
        const photos =  await getSharedPhotos(req.user.uid);
        res.status(200).json(photos);
    },
}