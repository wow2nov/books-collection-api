export const validateCreateBook = (req, res, next) => {
    const {title, author, user_id} = req.body;

    if (!title || !author || !user_id) {
        return res.status(400).json({
            success: false,
            message: "Title, author, and user_id are required."
        });
    }
    next();
};