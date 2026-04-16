const mongoose = require("mongoose");

const schema = mongoose.Schema({
  year: { type: Number, required: true },
  code: { type: String, required: true },
  isRootClass: { type: Boolean, default: false},
  classroomCode:{ type: Number, required: true },
});

module.exports = mongoose.model("ClassOfStudents", schema);