import pool from "../config/db.js";
 
export const createUser = async (req,res) => {
    try { 
        const { name, email, password } = req.body;

        const result = await pool.query (
            `insert into users (name, email, password) 
             values ($1, $2, $3) returning * ` ,
             [name, email, password]
        );
        
        res.status(201).json({
            success: true,
            user: result.rows[0],
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};