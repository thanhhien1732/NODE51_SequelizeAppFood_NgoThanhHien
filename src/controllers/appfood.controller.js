import appfoodService from "../services/appfood.service"

const appfoodController = {
    // Like nhà hàng
    likeRestaurant: async (req, res) => {
        try {
            const { userId, resId } = req.body;
            const created = await appfoodService.likeRestaurantService(userId, resId);
            return res.status(201).json({ message: 'Liked', data: created });
        } catch (err) {
            return res.status(500).json({ message: 'Like failed', error: err.message });
        }
    },

    // Unlike nhà hàng
    unlikeRestaurant: async (req, res) => {
        try {
            const { userId, resId } = req.body;
            const deleted = await appfoodService.unlikeRestaurantService(userId, resId);
            return res.json({ message: 'Unliked', deletedCount: deleted.count });
        } catch (err) {
            return res.status(500).json({ message: 'Unlike failed', error: err.message });
        }
    },

    // Lấy danh sách like theo user
    listLikesByUser: async (req, res) => {
        try {
            const data = await appfoodService.listLikesByUserService(req.params.userId);
            return res.json({ userId: req.params.userId, total: data.length, data });
        } catch (err) {
            return res.status(500).json({ message: 'List failed', error: err.message });
        }
    },

    // Lấy danh sách like theo nhà hàng
    listLikesByRestaurant: async (req, res) => {
        try {
            const data = await appfoodService.listLikesByRestaurantService(req.params.resId);
            return res.json({ resId: req.params.resId, total: data.length, data });
        } catch (err) {
            return res.status(500).json({ message: 'List failed', error: err.message });
        }
    },


    // Thêm đánh giá
    addRating: async (req, res) => {
        try {
            const { userId, resId, amount } = req.body;

            // Validate đơn giản
            const n = Number(amount);
            if (!Number.isFinite(n) || n < 1 || n > 5) {
                return res.status(400).json({ message: 'amount phải là số nguyên trong khoảng 1..5' });
            }

            const created = await appfoodService.addRatingService(userId, resId, n);
            return res.status(201).json({ message: 'Rated', data: created });
        } catch (err) {
            return res.status(500).json({ message: 'Rate failed', error: err.message });
        }
    },

    // Lấy danh sách đánh giá theo user
    listRatingsByUser: async (req, res) => {
        try {
            const userId = Number(req.params.userId);
            const data = await appfoodService.listRatingsByUserService(userId);
            return res.json({ userId, total: data.length, data });
        } catch (err) {
            return res.status(500).json({ message: 'List ratings by user failed', error: err.message });
        }
    },

    // Lấy danh sách đánh giá theo nhà hàng
    listRatingsByRestaurant: async (req, res) => {
        try {
            const resId = Number(req.params.resId);
            const data = await appfoodService.listRatingsByRestaurantService(resId);
            return res.json({ resId, total: data.length, data });
        } catch (err) {
            return res.status(500).json({ message: 'List ratings by restaurant failed', error: err.message });
        }
    },


    // Thêm order
    addOrder: async (req, res) => {
        try {
            const { userId, foodId, amount, code, arrSubId } = req.body;

            // Validate cơ bản
            if (!userId || !foodId || !amount || !code) {
                return res.status(400).json({ message: 'Thiếu trường bắt buộc: userId, foodId, amount, code' });
            }
            const amt = Number(amount);
            if (!Number.isFinite(amt) || amt <= 0) {
                return res.status(400).json({ message: 'amount phải là số > 0' });
            }

            const created = await appfoodService.addOrderService(userId, foodId, amt, code, arrSubId);
            return res.status(201).json({ message: 'Order created', data: created });
        } catch (err) {
            return res.status(500).json({ message: 'Create order failed', error: err.message });
        }
    }
}

export default appfoodController