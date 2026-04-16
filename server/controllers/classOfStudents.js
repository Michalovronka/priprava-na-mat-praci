const ClassOfStudents = require("../models/classOfStudents");

exports.getAllClassOfStudents = async (req, res) => {
  try {
    const result = await ClassOfStudents.find();
    if (result && result.length !== 0) {
      return res.status(200).send({
        msg: "ClassOfStudents found!",
        payload: result,
      });
    }
    res.status(404).send({ msg: "ClassOfStudents not found" });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getClassOfStudentsById = async (req, res) => {
  try {
    const result = await ClassOfStudents.findById(req.params.id);
    if (result) {
      return res.status(200).send({
        msg: "ClassOfStudents found",
        payload: result,
      });
    }
    res.status(404).send({ msg: "ClassOfStudents not found" });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.deleteClassOfStudents = async (req, res) => {
  try {
    const result = await ClassOfStudents.findByIdAndDelete(req.params.id);
    if (result) {
      return res.status(200).send({
        msg: "ClassOfStudents deleted",
      });
    }
    res.status(500).send({ msg: "Something went wrong" });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.updateClassOfStudents = async (req, res) => {
  try {
    const data = {
      year: req.body.year,
      code: req.body.code,
      isRootClass: req.body.isRootClass,
      classroomCode: req.body.classroomCode,
    };
    const result = await ClassOfStudents.findByIdAndUpdate(req.params.id, data);
    if (result) {
      return res.status(200).send({
        msg: "ClassOfStudents updated",
        payload: result,
      });
    }
    res.status(500).send({
      msg: "ClassOfStudents was not updated",
    });
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.createClassOfStudents = async (req, res) => {
  try {
    const data = new ClassOfStudents({
      year: req.body.year,
      code: req.body.code,
      isRootClass: req.body.isRootClass,
      classroomCode: req.body.classroomCode,
    });
    const result = await data.save();
    if (result) {
      return res.status(201).send({
        msg: "ClassOfStudents created",
        payload: result,
      });
    }
    res.status(500).send({
      msg: "ClassOfStudents was not created",
    });
  } catch (error) {
    res.status(500).send(error);
  }
};
