import mongoose from "mongoose";

async function dbConnection() {
    try {
        await mongoose.connect(process.env.MONGOODB_URL)
        console.log('db is connected')
    } catch (error) {
        console.log(error.message)
    }   
}
export default dbConnection;