const forecast = require("./data/forecast")
const geocode = require("./data/geocode")

const country = process.argv[2]
geocode(country, (error, data) => {

    if (error) {
        return console.log("GEOCODE ERROR:", error)
    }

    forecast(data.latitude, data.longtitude, (error, weather) => {

        if (error) {
            return console.log("FORECAST ERROR:", error)
        }
        console.log("-----------------------")
        console.log("Longitude:", data.longtitude)
        console.log("Latitude:", data.latitude)
        console.log("Weather Information:")
        console.log("Temperature:", weather.temp + "C")
        console.log("Condition:", weather.condition)
        console.log("------------------------")
    })
})
