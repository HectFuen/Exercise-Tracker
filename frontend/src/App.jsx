import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navigation from './components/Navigation.jsx';
import HomePage from './pages/HomePage.jsx';
import CreateExercisePage from './pages/CreateExercisePage.jsx';
import EditExercisePage from './pages/EditExercisePage.jsx';

import './App.css';

function App() {
    const [exerciseToEdit, setExerciseToEdit] = useState(null);

    return (
        <BrowserRouter>
            <header>
                <h1>Exercise Tracker</h1>
                <p>Track your exercises and monitor your progress.</p>
            </header>

            <Navigation />

            <main>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <HomePage
                                setExerciseToEdit={setExerciseToEdit}
                            />
                        }
                    />

                    <Route
                        path="/create-exercise"
                        element={<CreateExercisePage />}
                    />

                    <Route
                        path="/edit-exercise"
                        element={
                            exerciseToEdit
                                ? <EditExercisePage
                                    exerciseToEdit={exerciseToEdit}
                                  />
                                : <HomePage
                                    setExerciseToEdit={setExerciseToEdit}
                                  />
                        }
                    />
                </Routes>
            </main>

            <footer>
                <p>© 2026 Hector Fuentes</p>
            </footer>
        </BrowserRouter>
    );
}

export default App;
