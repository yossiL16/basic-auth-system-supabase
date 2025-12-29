import supabase from '../db.js'


export async function checkCredentials(req,res,next) {
    const {username , password } = req.body;
    if(!username || !password) {return res.status(400).json({error: "MISSING_FIELDS"})};
    const { data, error } = await supabase
    .from('users')
    .select()
    .eq('username', username)
    .eq('password', password);
    if(data.length < 1) {return res.status(404).json({ERROR: "NO_PERMISION", message: "Unauthorized"})};
    next();
}