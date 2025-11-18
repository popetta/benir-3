import mongoose from "mongoose";

export const connectDatabase = async ( ) => {
try {
const connection = await mongoose.connect(process.env.MONGO_URI, {
userNewUrlParser: true,
useUnifiedTopology: true,
useCreeateIdex: true,
});

console.info(`MongoDB Connected: ${connection.connection.host} `);
} catch (error) {
console.error(error.message);
process.exit();
}
};

// In server.js
connectDatabase()