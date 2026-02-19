import mongoose from "mongoose";

const UserSechema = new mongoose.Schema({
    name : String,
    email : String,
    password : String,
})

const User = mongoose.model("User", UserSechema)
export default User;