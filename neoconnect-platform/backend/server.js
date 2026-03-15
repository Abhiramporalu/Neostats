const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const cron = require("node-cron")

require("dotenv").config()

const Case = require("./models/Case")

const app = express()
const port = process.env.PORT || 5000
const mongoUri = process.env.MONGO_URI

app.use(cors())
app.use(express.json())

if (!mongoUri || !/^mongodb(\+srv)?:\/\//.test(mongoUri)) {
console.error("Invalid MONGO_URI. It must start with mongodb:// or mongodb+srv://")
process.exit(1)
}

// ROUTES
app.use("/api/cases", require("./routes/caseRoutes"))
app.use("/api/polls", require("./routes/pollRoutes"))


// 7-Day Escalation Rule
cron.schedule("0 0 * * *", async () => {

console.log("Checking for escalation...")

const cases = await Case.find({
status: { $in: ["Assigned","In Progress"] }
})

cases.forEach(async (c)=>{

const days = (Date.now() - new Date(c.createdAt)) / (1000*60*60*24)

if(days > 7){

c.status = "Escalated"

await c.save()

console.log(`Case escalated: ${c.trackingId}`)

}

})

})

mongoose.connect(mongoUri)
.then(()=>{
console.log("MongoDB connected")
app.listen(port,()=>{
console.log(`Server running on port ${port}`)
})
})
.catch((err)=>{
console.error("MongoDB connection failed")
console.error(err.message)
process.exit(1)
})