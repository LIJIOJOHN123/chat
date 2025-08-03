import mongoose from "mongoose";
import validate from "validator"
import bcrypt from "bcrypt"

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please provide your name"]
    },
    email:{
        type:String,
        required:[true,"Please provide your email address"],
        unique:[true, "This email id already exist"],
        lowercase:true,
        validate:[validate.isEmail, "please provide a valid email address"]
    },
    picture:{
        type:String,
        default:"https://scontent-blr1-2.xx.fbcdn.net/v/t39.30808-1/457317751_8435906699810849_6685063859668598638_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=101&ccb=1-7&_nc_sid=e99d92&_nc_ohc=rinSjFVUkIAQ7kNvwFuCveS&_nc_oc=Adl64DoXKj0IJuFMlOE3JMApxhOrTFQ149Q2dUrIFP2AyrHqWfu-4yoAn-yxIf4DP48&_nc_zt=24&_nc_ht=scontent-blr1-2.xx&_nc_gid=3Xaramjks3G1PXlCd7v2PQ&oh=00_AfQZ9BboClwkaAx-YzYZpU-0Rzw1XJsPU3_wZSDR4d2Vgg&oe=68953CA6"
    },
    status:{
        type:String,
        default:"Hey I am using whatsapp"
    },
    password:{
        type:String,
        required:[true, "Please provide your password"],
        minLength:[true, "Please make sure your password atleast 6 char long"],
        maxLegth:[true,"Please make sure your password maximum 28 char long"]
    }
},{
    collection:"users",
    timestamps:true
})
userSchema.pre("save", async function(next){
    try {
        if(this.isNew){
            const salt = await bcrypt.genSalt(10)
            const hashedPassword = await bcrypt.hash(this.password, salt)
            this.password = hashedPassword
        }
        next()
    } catch (error) {
        next(error)
    }
})
const User = mongoose.model.UserModel || mongoose.model("users", userSchema)

export default User