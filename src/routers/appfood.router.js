import express from "express"
import appfoodController from "../controllers/appfood.controller";
import { requireFields } from "../middlewares/validate";

const appfoodRouter = express.Router()

// Like nhà hàng
appfoodRouter.post('/likes', requireFields(['userId', 'resId']), appfoodController.likeRestaurant);

// Unlike nhà hàng
appfoodRouter.delete('/likes', requireFields(['userId', 'resId']), appfoodController.unlikeRestaurant);

// Lấy danh sách like theo user
appfoodRouter.get('/likes/by-user/:userId', appfoodController.listLikesByUser);

// Lấy danh sách like theo nhà hàng
appfoodRouter.get('/likes/by-restaurant/:resId', appfoodController.listLikesByRestaurant);


// Thêm đánh giá
appfoodRouter.post('/ratings', requireFields(['userId', 'resId', 'amount']), appfoodController.addRating);

// Lấy danh sách đánh giá theo user
appfoodRouter.get('/ratings/by-user/:userId', appfoodController.listRatingsByUser);

// Lấy danh sách đánh giá theo nhà hàng
appfoodRouter.get('/ratings/by-restaurant/:resId', appfoodController.listRatingsByRestaurant);


// Thêm order
appfoodRouter.post('/orders', requireFields(['userId', 'foodId', 'amount', 'code']), appfoodController.addOrder);

export default appfoodRouter