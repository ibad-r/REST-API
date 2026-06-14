const express  = require("express");

const app = express();  
app.use(express.json()); // Must be before app.post()  
 // we will add routes middleware etc in this app server
app.use("", require("./routes/todo"));

 
app.listen(3080, () => {
    console.log("App listen on PORT 3080!");
});

