import express from 'express'
import supabase from '../db.js'
import {checkCredentials} from '../middleware/validation.js'

const productsRouter = express();


productsRouter.get('/', checkCredentials, async (req,res) => {
    const {data,err} = await supabase
    .from('products')
    .select()
    res.status(200).send(data)
})



export default productsRouter;