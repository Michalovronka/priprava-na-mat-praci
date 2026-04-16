var express = require("express");
var router = express.Router();

const controller = require("../controllers/classOfStudents");

router.get("/", controller.getAllClassOfStudents);

//localhost:3000/cats/5sa4d949qw86d5sa4d6sa
//req.params.id

router.get("/:id", controller.getClassOfStudentsById);

router.delete("/:id", controller.deleteClassOfStudents);

router.put("/:id", controller.updateClassOfStudents);

router.post("/", controller.createClassOfStudents);

module.exports = router;
