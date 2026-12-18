
// Version A

// version B
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running successfully!");
});

app.get("/api/about",(req,res)=>{
    res.send("This is the about page");
});

app.get("/api/contact",(req,res)=>{
    res.send("This is the contact page");
});
// this is the route for the contact page

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});