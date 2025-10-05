import express from 'express';
import dotenv from "dotenv"
import bodyParser from 'body-parser';
import router from './routes/slack.routes';
import { slack } from './controller/slack.controller';
dotenv.config()
const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use('/api/slack', router)


app.get('/', async(req, res) => {
    try{

       const result =await slack.conversations.join({ channel: "C09JKDF2NEN" });
         res.status(200).json({ok:true,result})
    }
    catch(error){
        console.log(error)
    }

})


app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`)
})