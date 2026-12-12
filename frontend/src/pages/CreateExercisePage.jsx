import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateExercisePage() {
    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('lbs');
    const [date, setDate] = useState('');

    const navigate = useNavigate();

    const addExercise = async (event) => {
        event.preventDefault();

        const newExercise = {
            name, 
            reps: Number(reps),
            weight: Number(weight),
            unit,
            date
        };

        const response = await fetch('/exercises', {
            method: 'POST',
            body: JSON.stringify(newExercise),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.status === 201) {
            alert('Successfully added exercise!');
        } else {
            alert('Failed to add exercise.');
        }

        navigate('/');
    };

    return (
        <>
            <h2>Add Exercise</h2>
            <p>Enter the information for your new exercise.</p>

            <form onSubmit={addExercise} noValidate>
                <fieldset>
                    <legend>Exercise Information</legend>

                    <label>
                        Name:
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Reps:
                        <input
                            type="number"
                            value={reps}
                            onChange={e => setReps(e.target.value)}
                            min="1"
                            required
                        />
                    </label>

                    <label>
                        Weight:
                        <input
                            type="number"
                            value={weight}
                            onChange={e => setWeight(e.target.value)}
                            min="1"
                            required
                        />
                    </label>

                    <label>
                        Unit:
                        <select
                            value={unit}
                            onChange={e => setUnit(e.target.value)}
                        >
                            <option value="lbs">lbs</option>
                            <option value="kgs">kgs</option>
                        </select>
                    </label>

                    <label>
                        Date:
                        <input
                            type="text"
                            placeholder="MM-DD-YY"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            required
                        />
                    </label>

                    <button type="submit">Add Exercise</button>
                </fieldset>
            </form>
        </>
    );
}

export default CreateExercisePage;