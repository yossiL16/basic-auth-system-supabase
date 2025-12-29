import express from 'express'
import supabase from '../db.js'

 
const loginRouter = express();


loginRouter.post('/', async (req,res) => {
    
    const {username , password } = req.body;
    if(!username || !password) {return res.status(400).json({error: "MISSING_FIELDS"})};
    const { data, error } = await supabase
    .from('users')
    .select()
    .eq('username', username)
    .eq('password', password)
    if(data.length < 1) {return res.status(404).json({ERROR: "NO_PERMISION", message: "Wrong username or password."})}
    res.status(200).json({message: "Login successful"})
})


export default loginRouter;

