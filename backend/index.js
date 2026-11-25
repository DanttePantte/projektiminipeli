const app = require("./app")
const config = require("./utils/config")
const {getDb} = require("./utils/db")

const start = async () => {
	try {
		await getDb()
		app.listen(config.PORT, () => {
			console.log(`Server running on port ${config.PORT}`)
		})
	} catch (error) {
		console.error("Tietokantayhteyden muodostaminen epäonnistui.", error)
		process.exitCode = 1
	}
}

start()