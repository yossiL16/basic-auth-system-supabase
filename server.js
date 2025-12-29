import express from 'express'
import loginRouter  from './routers/login.js'
import productsRouter from './routers/products.js'

const port = 3001
const app = express();
app.use(express.json());


app.use('/login', loginRouter)
app.use('/products', productsRouter)



app.get('/', (req, res) => {
    res.status(200).send("good")
})








app.listen(port, () => {
    console.log(`http://localhost:${port}`);
})