 const express = require("express");
 const app = express();
 const mongoose = require("mongoose");
 const Listing = require("./models/listing");
 const path = require("path");
 const methodOverride = require("method-override");

 const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust"; 

 main()
 .then(() => {
   console.log("connected to db");
 })
 .catch((err) => {
  console.log(err);
 })

 async function main() {
    await mongoose.connect(MONGO_URL);
 }

 app.set("view engine", "ejs");
 app.set("views", path.join(__dirname, "views"));
 app.use(express.urlencoded({extended: true}));
 app.use(methodOverride("_method"));


 app.get("/",(req, res)=>{
  res.send("hi,I am ");
 });

 //index route
app.get("/listings", async (req, res) => {
   const allListings = await Listing.find({});
   res.render("listings/index.ejs", { allListings });   
  
})
//New route
app.get("/listings/new", (req, res) => {
   res.render("listings/new");
})

//shownRoute
app.get("/listings/:id", async (req, res) =>{
   let {id} = req.params;
   const listing = await Listing.findById(id);
   res.render("listings/show", { listing });
})
 
//create route
app.post("/listings", async (req, res) =>{
   let newlisting = new Listing(req.body.listing);
   await newlisting.save();
   res.redirect("/listings");

})

//Edit route
app.get("/listings/:id/edit", async (req, res) =>{
   let { id } = req.params;
   const listing = await Listing.findById(id);
   res.render("listings/edit.ejs", { listing });

});  

//update route
app.put("/listings/:id", async (req, res)=> {
   let { id } = req.params;
   Listing.findByIdAndUpdate(id, {...req.body.listing});

})


 

//  app.get("/testListing", async (req ,res) => {
//    let sampleListing = new Listing({
//     title: "My Home",
//     description: "By the beach",
//     price: 1200,
//     location: "calangut, goa",
//     country: "India",
//   });
//   await sampleListing.save();
//   console.log("sample was saved");
//   res.send("successfull testing");
//  });

 const PORT = 4040;
 app.listen( PORT, (req, res) => {
  console.log(`server running at http://localhost:${PORT}`);
 });



