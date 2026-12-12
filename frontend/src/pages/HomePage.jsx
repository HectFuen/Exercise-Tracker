import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ExerciseList from '../components/ExerciseList.jsx';

function HomePage({ setExerciseToEdit }) {
    const [exercises, setExercises] = useState([]);
    const navigate = useNavigate();

    const loadExercises = async () => {
        const response = await fetch('/exercises');
        const data = await response.json();
        setExercises(data);
    };

    useEffect(() => {
        loadExercises();
    }, []);

    const onDelete = async (_id) => {
        const response = await fetch(`/exercises/${_id}`, {
            method: 'DELETE'
        });

        if (response.status === 204) {
            setExercises(exercises.filter(exercise => exercise._id !== _id));
        } else {
            alert('Failed to delete exercise.');
        }
    };

    const onEdit = (exercise) => {
        setExerciseToEdit(exercise);
        navigate('/edit-exercise');
    };

    return (
        <>
            <h2>Exercise Log</h2>
            <p>View, edit, and delete your recorded exercises.</p>

            <ExerciseList
                exercises={exercises}
                onEdit={onEdit}
                onDelete={onDelete}
            />
        </>
    );
}

export default HomePage;