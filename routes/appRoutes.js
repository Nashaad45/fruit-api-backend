const express = require("express");
const router = express.Router();

const {
  createFruit, 
  getAllfruits ,
  updateFruit ,
   deleteFruit
} = require("../controllers/fruitController");

router.post("/fruits", createFruit);
router.get("/fruits" , getAllfruits);
router.patch("/fruits/:id" , updateFruit);
router.delete("/fruits/:id" , deleteFruit);


module.exports = router;