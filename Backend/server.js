
require('dotenv').config();
const app=require("./src/app");
const connecttodb=require("./src/config/connectTodb")

connecttodb();
app.listen(3000,()=>{
    console.log("Server is running")
})