import {getMyPhotos} from '../db/index.js'

export const getMyPhotosRoute = {
    method: 'get',
    path: '/my-photos',
    handler: async (req, res) => {
        const photos =  await getMyPhotos(req.user.uid);
        res.status(200).json(photos);
    },
}