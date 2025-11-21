import mongoose from "mongoose" 

export const connectDb = async () => {
    try {
       await mongoose.connect(process.env.MONGO_URI);   
        console.log('Data base connected succesfully');
    } catch (error) {
        console.error('Error dataBase connection failed', error); 
        process.exit(1); 
    } 
};   