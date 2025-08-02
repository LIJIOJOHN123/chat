export const register = async(req,res)=>{
    try {
        res.send("I am Lijo")
    } catch (error) {
        res.status(500).send(error)
    }
}

export const login = async(req,res)=>{
    try {
        res.send("I am Lijo")
    } catch (error) {
        res.status(500).send(error)
    }
}


export const logout = async(req,res)=>{
    try {
        
    } catch (error) {
        res.status(500).send(error)
    }
}
export const refreshtoken = async(req,res)=>{
    try {
        
    } catch (error) {
        res.status(500).send(error)
    }
}