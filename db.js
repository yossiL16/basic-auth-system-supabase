import "dotenv/config";
import { createClient } from "@supabase/supabase-js";




const supabase = createClient(
    "https://ypvkpdtezlesyieujgce.supabase.co",
    "sb_secret_5bkUbTIAI-4bAR1xeK_PLg_mXJCuSxx"
);


export default supabase