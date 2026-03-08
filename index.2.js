import express from express;
import axios from axios;
import bodyParser from "body-parser";

const app = express()

const API_URL = "https://dummyjson.com/users"



const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.render("index2.ejs", { content: "Waiting for the data..." })
})

app.post('/getUser', async (req, res) => {
    const id = req.body.id;
    try {
        const result = await axios.get(API_URL + `:${id}`)
        res.render("index2.ejs", { content: JSON.stringify(result.data) })
    }
    catch (err) {
        res.status(404).send(err.message)
    }
})

app.post('/postUser', async (req, res) => {
    const myUsername = req.body.user;
    const myPassword = req.body.pass;
    const myEmail = req.body.email;
    try {
        const result = await axios.post(API_URL, req.body, {
            username: myUsername,
            email: myEmail,
            password: myPassword
        })
        res.render("index2.ejs", { content: JSON.stringify(result.data) })
    }
    catch (err) {
        res.status(404).send(err.message)
    }
})

app.post('/putUser', async (req, res) => {
    const myUsername = req.body.user;
    const myPassword = req.body.pass;
    const myEmail = req.body.email;
    try {
        const result = await axios.put(API_URL, req.body, {
            username: myUsername,
            email: myEmail,
            password: myPassword
        })
        res.render("index2.ejs", { content: JSON.stringify(result.data) })
    }
    catch (err) {
        res.status(404).send(err.message)
    }
})
app.listen(() => {
    console.log(`Server is running on port: ${port}`)
})