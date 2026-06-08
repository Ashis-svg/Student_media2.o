import db from "../config/db";

exports.createComplaint = async (req, res) => {
    try {
        // 1. Extract email securely from the logged-in user object (set by middleware)
        const email = req.user.email; 
        
        // 2. Destructure only the remaining fields from the body
        const { comptype, complain } = req.body;

        // 3. Validate remaining fields
        if (!comptype || !complain) {
            return res.status(400).json({ message: "Complaint type and description are required" });
        }

        if (comptype !== 'fur' && comptype !== 'ele') {
            return res.status(400).json({ message: "Invalid complaint type." });
        }

        // 4. Insert data safely into MySQL
        const sql = `INSERT INTO complaints (email, comptype, complain) VALUES (?, ?, ?)`;
        await db.execute(sql, [email, comptype, complain]);

        return res.status(201).json({ message: "Complaint submitted successfully!" });

    } catch (error) {
        console.error("Error in sending complaint:", error);
        return res.status(500).json({ message: "Server error during sending complaint" });
    }
};