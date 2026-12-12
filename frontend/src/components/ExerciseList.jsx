import Exercise from "./Exercise.jsx";

function ExerciseList({ exercises, onEdit, onDelete }) {
    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Reps</th>
                    <th>Weight</th>
                    <th>Unit</th>
                    <th>Date</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {exercises.map(exercise => (
                    <Exercise
                        exercise={exercise}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        key={exercise._id}
                    />
                ))}
            </tbody>
        </table>
    );
}

export default ExerciseList;