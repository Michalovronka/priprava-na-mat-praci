var express = require("express");
var router = express.Router();

const controller = require("../controllers/student");

router.get("/", controller.getAllStudents);

//localhost:3000/cats/5sa4d949qw86d5sa4d6sa
//req.params.id

router.get("/:id", controller.getStudentById);

router.delete("/:id", controller.deleteStudent);

router.put("/:id", controller.updateStudent);

router.patch("/addClass/:id", controller.addClassToStudent);

router.post("/", controller.createStudent);

module.exports = router;
