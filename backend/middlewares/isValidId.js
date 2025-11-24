import { isValidObjectId } from "mongoose";

import { HttpError } from "../helpers/index.js";

// Middleware to validate MongoDB ObjectId in request params
const isValidId = (req, res, next)=> {
    const {id} = req.params;
    
    // Check if id is a valid ObjectId
    if(!isValidObjectId(id)) {
        return next(HttpError(404, `${id} not valid id`))
    }
    
    next();
}

export default isValidId;