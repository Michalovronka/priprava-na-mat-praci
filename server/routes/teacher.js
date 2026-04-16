var express = require("express");
var router = express.Router();

const controller = require("../controllers/teacher");

router.get("/", controller.getAllTeachers);

//localhost:3000/cats/5sa4d949qw86d5sa4d6sa
//req.params.id

router.get("/:id", controller.getTeacherById);

router.delete("/:id", controller.deleteTeacher);

router.put("/:id", controller.updateTeacher);

router.post("/", controller.createTeacher);

module.exports = router;
