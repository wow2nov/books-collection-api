import { pool } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
 
export const createUser = async (req,res) => {
    try { 
        const { name, email, password } = req.body;

        const existingUser = await pool.query(
            `select * from users where email = $1`,
            [email]
        );

        if(existingUser.rows.length > 0){
            return res.status(400).json({
                success:false,
                message: "Email already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query (
            `insert into users (name, email, password) 
             values ($1, $2, $3) returning id, name, email ` ,
             [name, email, hashedPassword]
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

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await pool.query(
            `select * from users where email = $1`,
            [email]
        );
    const user = result.rows[0];

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }
    
    const token = jwt.sign(
        {id: user.id},
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.status(200).json({
        success: true,
        token,
    });
   } catch (error) {
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
   }
};

export const logoutUser = async (req, res) => {
    try{
        res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};