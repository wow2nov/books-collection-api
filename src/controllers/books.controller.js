import pool from "../config/db.js";

export const createBook = async (req, res) => {
 try{
        const {title, author} = req.body;

        const user_id = req.user.id;

        const result = await pool.query(
            `insert into books (title, author, user_id) 
            values ($1, $2, $3) returning *`,
            [title, author, user_id]
    );

    res.status(201).json({
        success: true,
        book: result.rows[0],
    });
 }catch (error){
    res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
   }
};


export const getBooksByUser = async (req, res) => {
    try {
        const { user_id } = req.query

        const result = await pool.query (
            `select * from books where user_id = $1`,
            [user_id]
        );

        res.status(200).json({
            success: true,
            books: result.rows,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}