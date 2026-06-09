
//feedback
//attandance
import db from "../config/db"
let attandanceCounter=0;
let ratingCounter=0;
let count=0;

//HERE A TBALE I WILL MAKE NAME counter WITH ID cnt and rat

query1=`'UPDATE counter SET attandanceCounter = attandanceCounter + 1 WHERE id = cnt`
query2=`'UPDATE counter SET attandanceCounter = ${(ratingCounter)/count} WHERE id = rat`

exports.attandance=async(req,res)=>{
    try{
        document.getElementById('att-btn').addEventListener("click",()=>{
            attandanceCounter++;

            await db.query(attandanceCounter);
        })
    }

    catch(error){
        console.error("Error in giving attandence:", error);
        return res.status(500).json({ message: "Server error during giving attandance" });
    }
}


exports.ratings=async (req,res)=>{
    try{
        document.getElementById('1').addEventListener("click",()=>{
            ratingCounter+=1;
            count+=1;
            await db.query(query2)
        })

         document.getElementById('2').addEventListener("click",()=>{
            await db.query(query2)
 
        })
         document.getElementById('3').addEventListener("click",()=>{
            await db.query(query2)
 
        })
         document.getElementById('4').addEventListener("click",()=>{
            await db.query(query2)
 
        })
         document.getElementById('5').addEventListener("click",()=>{
            await db.query(query2)
 
        })



    }

    catch(error){
        console.error("Error in giving rating", error);
        return res.status(500).json({ message: "Server error during giving rating" });
    }
}