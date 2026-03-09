import type { Response, Request } from "express"
import express from "express"
import { generateAIResponse } from "./utils/ai"

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.send("Hello world!")
})
app.post('/api/hello', async (req: Request, res: Response) => {
    const {prompt} = req.body

    const reply = await generateAIResponse(prompt)
})


app.listen(port, () => {
    console.log("server is running on http://localhost:3000");
    
})