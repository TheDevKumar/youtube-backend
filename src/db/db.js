import mongoose, { connect } from 'mongoose'
import { DB_NAME } from '../constant.js'

const connectDB = async()=>{
    try {
      const connectionIntense = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\nMongoDB connected !! DB HOST: ${connectionIntense.connection.host}`);
    } catch (error){
        console.log("MONGODB Connection Error" , error)
        process.exit(1)
    }
}

export default connectDB 