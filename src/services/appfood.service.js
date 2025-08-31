import prisma from "../common/prisma/init.prisma";

const appfoodService = {
    // Like nhà hàng (Like 1 lần duy nhất, gọi lại thì cập nhật thời gian)
    likeRestaurantService: async (userId, resId) => {
        return prisma.like_res.upsert({
            where: { user_id_res_id: { user_id: +userId, res_id: +resId } },
            update: { date_like: new Date() },
            create: { user_id: +userId, res_id: +resId, date_like: new Date() }
        });
    },

    // Unlike nhà hàng
    unlikeRestaurantService: async (userId, resId) => {
        return prisma.like_res.deleteMany({
            where: { user_id: +userId, res_id: +resId }
        });
    },

    // Lấy danh sách like theo user
    listLikesByUserService: async (userId) => {
        return prisma.like_res.findMany({
            where: { user_id: +userId },
            include: { restaurant: true }
        });
    },

    // Lấy danh sách like theo nhà hàng
    listLikesByRestaurantService: async (resId) => {
        return prisma.like_res.findMany({
            where: { res_id: +resId },
            include: { user: true }
        });
    },


    // Thêm đánh giá (Rating 1 lần duy nhất, gọi lại thì cập nhật điểm + thời gian)
    addRatingService: async (userId, resId, amount) => {
        return prisma.rate_res.upsert({
            where: { user_id_res_id: { user_id: +userId, res_id: +resId } },
            update: { amount: +amount, date_rate: new Date() },
            create: { user_id: +userId, res_id: +resId, amount: +amount, date_rate: new Date() }
        });
    },

    // Lấy danh sách đánh giá theo user
    listRatingsByUserService: async (userId) => {
        return prisma.rate_res.findMany({
            where: { user_id: +userId },
            include: { restaurant: true }
        });
    },

    // Lấy danh sách đánh giá theo nhà hàng
    listRatingsByRestaurantService: async (resId) => {
        return prisma.rate_res.findMany({
            where: { res_id: +resId },
            include: { user: true }
        });
    },


    // Thêm order
    addOrderService: async (userId, foodId, amount, code, arrSubId) => {
        const arr_sub_id = Array.isArray(arrSubId) ? arrSubId.join(',') : (arrSubId ?? null);

        return prisma.order.create({
            data: {
                user_id: +userId,
                food_id: +foodId,
                amount: +amount,
                code: String(code),
                arr_sub_id
            }
        });
    }
}

export default appfoodService