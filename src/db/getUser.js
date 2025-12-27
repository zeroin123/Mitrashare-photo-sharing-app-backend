import User from '../models/Users.js'
 
export const getUser = async(userId) => {
    const user = await User.findOne({id:userId})
    return user
}