let express=require('express');
const app=express();
const { v4: uuidv4 } = require('uuid');
let path=require('path');
const methodOverride = require('method-override');
let port =8080;
app.use(express.urlencoded({ extended: true })); // for form data
app.use(express.json()); // for JSON data (if using Postman / APIs)
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.static(path.join(__dirname,'public')));
app.use(methodOverride('_method'));

let posts=[
    {
        id:uuidv4(),
        title: 'Aiza', content: 'Life is what happens to you while you are busy making other plans'},
    {id:uuidv4(),
        title: 'Asma', content: 'The purpose of life is to live it, to taste experience to the utmost, to reach out eagerly and without fear for newer and richer experience'},
    {id:uuidv4(),
        title: 'Fatima', content: 'In three words I can sum up everything I\'ve learned about life: it goes on'},
]


app.get('/posts/new',(req,res)=>{
    res.render('new');
})

app.get('/',(req,res)=>{res.render('index',{posts})});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


app.get('/posts/:id',(req,res)=>{
    let id=req.params.id;
    let post=posts.find(p=>p.id===id);
    res.render('show',{post});
})

app.get('/posts/:id/edit',(req,res)=>{
    let{id} =req.params;
    let post=posts.find(p=>p.id===id);
    res.render('edit',{post});

})

app.post('/posts/',(req,res)=>{
    let id=uuidv4();
    let {title,content}=req.body;
    posts.push({id,title,content});
    res.redirect('/');
})


app.patch('/posts/:id',(req,res)=>{
    let {id}=req.params;
    let newcontent=req.body.content;
    let post=posts.find(p=>p.id===id);
    post.content=newcontent;
    res.redirect('/');
    
})

app.delete('/posts/:id',(req,res)=>{
    let {id}=req.params;
    posts=posts.filter(p=>p.id!==id);
    res.redirect('/');
})
