import {getPhoto} from './getPhoto.js'
import {getUser} from './getUser.js'

export const getPopulatedPhoto = async (photoId) => {
    const photo = await getPhoto(photoId)
    const users = await Promise.all(
        photo.sharedWith.map(userId=>getUser(userId))
    )
    console.log('shared with users:',users)
    const userEmails = users.map(user=>user.email)
    const populatedPhoto = {
        ...photo._doc,
        sharedWithEmails: userEmails
    };
    return populatedPhoto;
}

