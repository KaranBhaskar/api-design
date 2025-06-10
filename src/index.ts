//entry to our application
import app from "./server.ts"
import {env} from "../env.ts"

app.listen(env.PORT,()=>{
    console.log(`server is running on the port ${env.PORT}`)   
    })