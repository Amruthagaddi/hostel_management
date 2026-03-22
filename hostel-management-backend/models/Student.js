const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");// import sequelize from server.js

const Student = sequelize.define("students", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  regNo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  department: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  roomNo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  timestamps: true, // optional: adds createdAt and updatedAt columns
});

module.exports = Student;
