import AppError from '../utils/AppError.js';

const notFoundMiddleware = (req, res, next)=>{
    next(new AppError(`Can't find ${req.originalUrl} on our server`, 404));

}
export default notFoundMiddleware;