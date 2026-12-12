/**
 * Hector Fuentes
 */
import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_DB_NAME = 'exercise_db';

let connection = undefined;

const exerciseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    reps: { type: Number, required: true },
    weight: { type: Number, required: true },
    unit: { type: String, required: true },
    date: { type: String, required: true }
});

const Exercise = mongoose.model('Exercise', exerciseSchema);

/**
 * This function connects to the MongoDB server and to the database
 *  'exercise_db' in that server.
 */
async function connect(){
    try{
        connection = await mongoose.connect(process.env.MONGODB_CONNECT_STRING, 
                {dbName: EXERCISE_DB_NAME});
        console.log("Successfully connected to MongoDB using Mongoose!");
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

async function createExercise(name, reps, weight, unit, date) {
    const exercise = new Exercise({
        name,
        reps,
        weight,
        unit,
        date
    });

    return await exercise.save();
}

async function getExercises() {
    return await Exercise.find({});
}

async function getExerciseById(_id) {
    if (!mongoose.isValidObjectId(_id)) {
        return null;
    }

    return await Exercise.findById(_id);
}

async function updateExercise(_id, name, reps, weight, unit, date) {
    if (!mongoose.isValidObjectId(_id)) {
        return null;
    }

    return await Exercise.findByIdAndUpdate(
        _id, 
        { name, reps, weight, unit, date },
        { new: true }
    );
}

async function deleteExercise(_id) {
    if (!mongoose.isValidObjectId(_id)) {
        return null;
    }

    return await Exercise.findByIdAndDelete(_id);
}

export { 
    connect,
    createExercise,
    getExercises, 
    getExerciseById,
    updateExercise,
    deleteExercise
};