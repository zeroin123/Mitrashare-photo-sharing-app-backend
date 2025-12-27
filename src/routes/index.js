
export {protectRouteMiddleWare} from "./protectRouteMiddleWare.js";
import {getPhotoRoute} from './getPhotoRoute.js'
import {getMyPhotosRoute} from "./getMyPhotosRoute.js";
import { getSharedPhotosRoute } from "./getSharedPhotosRoute.js";
import { uploadPhotoRoute } from "./uploadPhotoRoute.js";
import { shareWithEmailRoute } from "./shareWithEmailRoute.js";

export const routes = [
    getMyPhotosRoute,
    getSharedPhotosRoute,
    uploadPhotoRoute,
    getPhotoRoute,
    shareWithEmailRoute
];