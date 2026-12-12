/**
 * Hector Fuentes
 */
import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercises_model.mjs';

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

function isDateValid(date) {
    const format = /^\d\d-\d\d-\d\d$/;
    return format.test(date);
}

function isExerciseValid(body) {
    return (
        Object.keys(body).length === 5 &&
        typeof body.name === 'string' &&
        body.name.length > 0 &&
        Number.isInteger(body.reps) &&
        body.reps > 0 &&
        Number.isInteger(body.weight) &&
        body.weight > 0 &&
        (body.unit === 'kgs' || body.unit === 'lbs') &&
        typeof body.date === 'string' &&
        isDateValid(body.date)
    );
}

app.post('/exercises', asyncHandler(async (req, res) => {
    if (!isExerciseValid(req.body)) {
        return res.status(400).json({ Error: "Invalid request" });
    }

    const exercise = await exercises.createExercise(
        req.body.name,
        req.body.reps,
        req.body.weight,
        req.body.unit,
        req.body.date
    );

    res.status(201).json(exercise);
}));

app.get('/exercises', asyncHandler(async (req, res) => {
    const results = await exercises.getExercises();
    res.status(200).json(results);
}));

app.get('/exercises/:_id', asyncHandler(async (req, res) => {
    const exercise = await exercises.getExerciseById(req.params._id);

    if (exercise === null) {
        res.status(404).json({ Error: "Not found" });
    } else {
        res.status(200).json(exercise);
    }
}));

app.put('/exercises/:_id', asyncHandler(async (req, res) => {
    if (!isExerciseValid(req.body)) {
        return res.status(400).json({ Error: "Invalid request" });
    }

    const exercise = await exercises.updateExercise(
        req.params._id,
        req.body.name,
        req.body.reps,
        req.body.weight,
        req.body.unit,
        req.body.date
    );

    if (exercise === null) {
        res.status(404).json({ Error: "Not found" });
    } else {
        res.status(200).json(exercise);
    }
}));

app.delete('/exercises/:_id', asyncHandler(async (req, res) => {
    const exercise = await exercises.deleteExercise(req.params._id);

    if (exercise === null) {
        res.status(404).json({ Error: "Not found" });
    } else {
        res.status(204).send();
    }
}));

app.listen(PORT, async () => {
    await exercises.connect()
    console.log(`Server listening on port ${PORT}...`);
});