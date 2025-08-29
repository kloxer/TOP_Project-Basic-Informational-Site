const express = require('express')

const app = express()
const { render } = require('ejs');

app.set('view engine', 'ejs');
app.use(express.urlencoded({enxtended:true}))

app.get('/', (req,res) => {
    res.render('index', {title:"Welcome to my home page"})
})

app.get("/home", (req,res)=>{
    res.redirect('/')
})
app.get('/about', (req,res) => {
    res.render('about', {title:"Aboot"} )
})

app.get('/contact-me', (req,res) => {
    res.render('contact', {title:"Contact Me"})
})

app.use((req,res) =>{
    res.status(404).render('404')
})
app.listen(3000, () => {
  console.log('Server started on port 3000');
});