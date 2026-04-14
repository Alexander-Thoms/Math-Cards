const express = require(`express`);
const expresshandlebars = require(`express-handlebars`);
const engine = expresshandlebars.engine;
const app = express();
const path = require(`path`);
const port = 8080
app.engine(`hbs`, engine({extname: `.hbs`}));
app.set(`view engine`, `hbs`);
app.set(`views`, `./views`);
app.use(express.static(path.join(__dirname, `public`)));



app.get(`/`, (req, res)=>{
    res.render(`home`, {add: "/add", sub: "/sub", multi: "/multi", devide: "/div"});
});

app.get("/add", (req, res)=>{
    //get random
    let random = Math.floor(Math.random() * 10)
    let number1 = random
    let number2 = random
    let answer = number1 + number2

    //addthem together
    res.render("math", {layout: "math", number1: number1, number2: number2, answer: answer, op: "+"})
});

app.get(`/sub`, (req, res)=>{
     let random = Math.floor(Math.random() * 10)
    let number1 = random
    let number2 = random
    let answer = number1 - number2
    res.render(`math`, {layout: "math", number1: number1, number2: number2, answer: answer, op: "-"})
});

app.get(`/multi`, (req, res)=>{
     let random = Math.floor(Math.random() * 10)
    let number1 = random
    let number2 = random
    let answer = number1 * number2
    res.render(`math`, {layout: "math", number1: number1, number2: number2, answer: answer, op: "*"})
});

app.get(`/div`, (req, res)=>{
     let random = Math.floor(Math.random() * 10)
    let number1 = random
    let number2 = random
    let answer = number1 / number2
    res.render(`math`, {layout: "math", number1: number1, number2: number2, answer: answer, op: "/"})
});







app.listen(port, ()=> console.log(`port is running on: `, port))