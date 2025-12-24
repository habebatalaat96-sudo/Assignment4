const e = require("express");
const express = require("express")

const app = express()

app.use(express.json()) 




const fs = require("fs");
const { stringify } = require("querystring");


users = JSON.parse(fs.readFileSync("users.json" , "utf8"))



// Q 1)


app.post("/add-user" , (req,res)=>{

    let {name , age , email } = req.body

    let existUser = users.find(x=> x.email == email)

    if(existUser){
        res.json({message: "email already exist"})
    }
    else{
        let id = users.length+1

        users.push({id, name ,age , email }) 
        res.json({message: "user added successfully", users})
        fs.writeFileSync("users.json" , JSON.stringify(users))
        res.end()
    }
})



// Q 2 )

app.patch("/update-user/:id" , (req,res)=>{

    let { id } = req.params
    let userIndex = users.findIndex(user => user.id == id)


    if (userIndex == -1) {
        res.json({message : "user ID not found"})
    }

    else{

        let { name , age , email } = req.body

        name ? users[userIndex].name = name : null
        age ? users[userIndex].age = age : null
        email ? users[userIndex].email = email : null

        res.json({message: "user updated successfully", users})
        fs.writeFileSync("users.json" , JSON.stringify(users))
        res.end()
     }


})

// Q 3)

app.delete("/delete-user/:id" , (req,res)=>{


    let {id} = req.params


   let existuser = users.findIndex((x=> x.id == id))

    if(existuser == -1){

        res.json({ message: "user not found"});

    }
    else{
        
        users.splice(existuser , 1)
        res.json({message: "user deleted successfully", users})
        fs.writeFileSync("users.json" , JSON.stringify(users))

    }
})

// Q 4)

app.get("/get-user-by-name" , (req ,res)=>{


    let{name} = req.query  

    
    let userdata = users.find(x=> x.name == name)
    if(userdata){

        res.json(userdata)

    }
    else{
        res.json("user not found")
    }
})




// Q 5 )


app.get("/get-all-users" , (req , res)=>{

    res.json(users)
})


// Q 6)

app.get("/get-user-filter" , (req , res)=>{

    let{age} = req.query  

    let filterByAge = users.filter(users=> users.age > age )

    if(filterByAge.length == 0){
        res.json({ message: " no users found"});


    }
    else{
        res.json(filterByAge)


    }


})




// Q 7 )

app.get("/get-user-by-id/:id" , (req ,res)=>{


    let{id} = req.params  

    

    let userdata = users.find(x=> x.id == id)
    if(userdata){

        res.json(userdata)

    }
    else{
        res.json("user not found")
    }
})




app.listen(3000 , ()=>{

    console.log("server is running on port 3000");
    
})