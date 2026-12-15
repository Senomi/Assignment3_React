import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import ListEmployeeComponent from './Components/ListEmployeeComponent';
import AddEmployeeComponent from './Components/AddEmployeeComponent';

const App: React.FC = () => {
    return (
        <Router>
            <div className="app-wrapper">
                <Header />
                <main className="app-content">
                    <Routes>
                        <Route path="/" element={<ListEmployeeComponent />} />
                        <Route path="/add-employee" element={<AddEmployeeComponent />} />
                        <Route path="/update-employee/:id" element={<AddEmployeeComponent />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
};

export default App;