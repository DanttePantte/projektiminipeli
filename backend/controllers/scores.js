const express = require("express")
const Score = require("../models/score")
const ScoreRouter = express.Router()


const games = new Set(["2048", "guess", "memory", "mahjong", "minesweeper"])
 
ScoreRouter.get("/", async (request, response) => {
  const game = request.query.game
  if (games.has(game)) {
    return response.status(400).json({error: "Virhe"})
  }
 
  try {
    const scores = await Score.findAll({
      where: {game},
      order: [["score", "DESC"], ["id", "ASC"]],
    })
    response.json(scores)
  } catch (error) {
    response.status(500).json({error: "Tuloslistan lataaminen epäonnistui."})
  }
})
 
ScoreRouter.post("/", async (request, response) => {
  const {game, playerName, score} = request.body

    return response.status(400).json({error: "Virheelliset tiedot"})
})
module.exports = ScoreRouter

