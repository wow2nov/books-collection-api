import { pool } from "../config/db.js";

export const createBook = async (req, res) => {
 try{
        const {title, author, category} = req.body;

        const user_id = req.user.id;

        const result = await pool.query(
            `insert into books (title, author, category, user_id) 
            values ($1, $2, $3, $4) returning *`,
            [title, author,category, user_id]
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
        const user_id = req.user.id;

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

export const getBookById = async (req, res) => {
    try {
      const { id } = req.params;
      const user_id = req.user.id;

  
      const result = await pool.query(
        "SELECT * FROM books WHERE id = $1 and user_id = $2",
        [id, user_id]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Book not found"
        });
      }
  
      res.json({
        success: true,
        data: result.rows[0]
      });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Server error"
      });
    }
  };
  
export const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author } = req.body;
        const user_id = req.user.id;

        const result = await pool.query(
            `update books
            set title = $1, author =$2
            Where id = $3 and user_id = $4
            returning *`,
            [title, author, id, user_id]
        );
    if (result.rows.length === 0) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });

    }

    res.status(200).json({
        success: true,
        book: result.rows[0]
    })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}; 

export const deleteBook = async (req, res) => {
    try{
        const { id } = req.params;
        const user_id = req.user.id;

        const result = await pool.query(
            `delete from books where id = $1 and user_id = $2
            returning * `,
            [id, user_id]
        );
    
        if (result.rows.length === 0){
            return res.status(404).json({
                success: false,
                message:"Book not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "book deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
};