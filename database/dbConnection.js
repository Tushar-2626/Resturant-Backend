import mongoose from 'mongoose';

export const dbConnection = () => {
    mongoose.connect(process.env.MONGO_URI, {
        dbName: "RESTURANT"
}).then(() => {
    console.log("Connected to databasesuccessfully");
}).catch((err) => {
    console.log(`Some error occoured while connecting to database! ${err}`);
});
}