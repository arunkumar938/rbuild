//1. create json server
const jsonServer = require('json-server')

//2. create a server using jsonserver
const rbuilderServer = jsonServer.create()

//3. creation of middleware
const middleware = jsonServer.defaults()

//4.
const router = jsonServer.router("db.json")

//5.
rbuilderServer.use(middleware)
rbuilderServer.use(router)

//6.
const port = 3000||process.env.port

//7.
rbuilderServer.listen(port,()=>{
    console.log("Resume Builder Server running on the port"+port);
    
})