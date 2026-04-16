const mongoose = require("mongoose");

const schema = mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  averageGrade: { type: Number, required: true },

  classOfStudents: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ClassOfStudents",
    required: true
  }
});

module.exports = mongoose.model("Student", schema);