const { Model, DataTypes } = require("sequelize")
const { sequelize } = require("../utils/db")

class Score extends Model { }
Score.init({ 
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  game: {
    type: DataTypes.TINYINT,
    allowNull: false
  },
  player: {
    type: DataTypes.STRING,
    defaultValue: "Guest"
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  sequelize,
  timestamps: false,
  underscored: true,
  modelName: "score"
})

module.exports = Score