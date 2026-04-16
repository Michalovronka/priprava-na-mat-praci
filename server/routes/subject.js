var express = require("express");
var router = express.Router();

const controller = require("../controllers/subject");

router.get("/", controller.getAllSubjects);

//localhost:3000/cats/5sa4d949qw86d5sa4d6sa
//req.params.id

router.get("/:id", controller.getSubjectById);

router.delete("/:id", controller.deleteSubject);

router.put("/:id", controller.updateSubject);

router.post("/", controller.createSubject);

module.exports = router;
