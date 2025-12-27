
export {protectRouteMiddleWare} from "./protectRouteMiddleWare.js";

import {getMyPhotosRoute} from "./getMyPhotosRoute.js";
import { getSharedPhotosRoute } from "./getSharedPhotosRoute.js";
import { uploadPhotoRoute } from "./uploadPhotoRoute.js";


export const routes = [
    getMyPhotosRoute,
    getSharedPhotosRoute,
    uploadPhotoRoute
];