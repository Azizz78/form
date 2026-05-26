const users=[]
const http = require('http');
const server = http.createServer((req,res)=>{
  res.setHeader("Content-Type","text/html")
  const url= req.url.toLowerCase()
  if(url==="/"){
    res.write(`
      <html>
      <head><title>Login</title></head>
      <body>

      <h2>Enter Details</h2>

      <form action="/submit" method="POST">
        <input type="text" name="username" placeholder="Username"><br><br>
        <input type="number" name="age" placeholder="Age"><br><br>

        <input type="radio" name="gender" value="male"> Male
        <input type="radio" name="gender" value="female"> Female<br><br>

        <button type="submit">Submit</button>
      </form>

      <br>
      <a href="/user">View Users</a>

      </body>
      </html>
    `);
    res.end()
  }else if (url==="/submit" && req.method==="POST"){
    const body=[]
    req.on("data",chunk=>{
      body.push(chunk)
    })
    req.on("end",()=>{
      const fullbody=Buffer.concat(body).toString()
      const display= new URLSearchParams(fullbody)
      const bodyobj={}
      for(const[key,val] of display.entries()){
        bodyobj[key]=val
      }
      users.push(bodyobj)
    console.log(bodyobj)
    res.statusCode=302
    res.setHeader("Location","/")
    res.end()
    
    })

}else if(url.startsWith("/user")){
  res.write("<a href='/'> Back to home page</a><br><br>")
  
  for(let user of users){
    for(let key in user){
      res.write(`${key}: ${user[key]} <br>`)
    }
    res.write("<br>")
  }

  res.end()
}

})
let port=4013
server.listen(port,()=>{
  console.log(`server is running on http://localhost:${port}`)
})

    
