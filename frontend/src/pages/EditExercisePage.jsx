import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EditExercisePage({ exerciseToEdit }) {
    const [name, setName] = useState(exerciseToEdit.name);
    const [reps, setReps] = useState(exerciseToEdit.reps);
    const [weight, setWeight] = useState(exerciseToEdit.weight);
    const [unit, setUnit] = useState(exerciseToEdit.unit);
    const [date, setDate] =useState(exerciseToEdit.date);

    const navigate = useNavigate();

    const editExercise = async (event) => {
        event.preventDefault();

        const updatedExercise = {
            name, 
            reps: Number(reps),
            weight: Number(weight),
            unit,
            date
        };

        const response = await fetch(`/exercises/${exerciseToEdit._id}`, {
            method: 'PUT',
            body: JSON.stringify(updatedExercise),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.status === 200) {
            alert('Successfully updated exercise!');
        } else {
            alert('Failed to update exercise.');
        }

        navigate('/');
    };

    return (
        <>
            <h2>Edit Exercise</h2>
            <p>Update the information for your exercise.</p>

            <form onSubmit={editExercise} noValidate>
                <fieldset>
                    <legend>Exercise Information</legend>

                    <label>
                        Name:
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </label>

                    <label>
                        Reps:
                        <input
                            type="number"
                            value={reps}
                            onChange={e => setReps(e.target.value)}
                        />
                    </label>

                    <label>
                        Weight:
                        <input
                            type="number"
                            value={weight}
                            onChange={e => setWeight(e.target.value)}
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
                        />
                    </label>

                    <button type="submit">Save Changes</button>
                </fieldset>
            </form>
        </>
    );
}

export default EditExercisePage;