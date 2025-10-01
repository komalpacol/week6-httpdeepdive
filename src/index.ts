import express from 'express';

const app = express();

const PORT = 3000;
app.use(express.json());

const users: any = [];

function generatetoken() {
    return Math.random();
}

app.post("/signup", function (req, res) {

    const username = req.body.username;
    const password = req.body.password;

    users.push({
        username: username,
        password: password

    })
                                    
    res.json({
        message: "YOU ARE SIGNED IN"
    })

})

app.post("/signin", function (req, res) {

    const username = req.body.username;
    const password = req.body.password;
    
    let founduser = null;

    for (let i = 0; i < users.length; i++) {
        if (users[i].username == username && users[i].password == password) {
            founduser = users[i];
        }
    }
    if (founduser) {
        const token = generatetoken();
        founduser.token = token;
        res.json({
            token: token

        })
    } else {
        res.status(403).send({
            message: "INVALID USERNAME OR PASSWORD"
        })

    }
})
app.listen(3000);


console.log(`Server running on ${PORT}`);