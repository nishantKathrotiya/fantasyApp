const express = require("express");
const app = express();
const userSchema = require("./schema");

const dbConnect = require("../config/connect");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const PORT = 4000;

//database connect
dbConnect();

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        credentials: true,
        origin: "http://localhost:3000",
    })
);

//def route
app.get("/", (req, res) => {
	req.header("Access-Control-Allow-Origin", "http://localhost:3000");
	return res.json({
		success:true,
		message:'Your server is up and running....'
	});
});

app.post('/create',async (req,res)=>{
    try{
        const resposnse = await userSchema.create({
            firstName:"Mohil",
            email:"Mohil@gmail.com"
        })
        return res.json({
            success:true,
            data:resposnse
        })
    }catch(err){
        console.log(err);
    }
})

app.get('/read',async(req,res)=>{
        try{
            const resposnse = await userSchema.find({})
            return res.json({
                success:true,
                data:resposnse
            })
        }catch(err){
            console.log(err);
        }
})

app.patch('/patch',async(req,res)=>{
    try{
        const {email} = req.body;
        const resposnse = await userSchema.findOneAndUpdate({email},{firstName:"Barvaliya"})
        return res.json({
            success:true,
            data:resposnse
        })
    }catch(err){
        console.log(err);
    }
})

app.listen(PORT, () => {
	console.log(`App is running at ${PORT}`);
  });