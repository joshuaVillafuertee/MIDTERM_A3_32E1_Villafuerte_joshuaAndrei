import React from 'react';
import { useNavigate } from 'react-router-dom';
import AddQuoteForm from '../components/AddQuoteForm';
import { addQuote } from '../api/quoteService';

const AddQuote = () => {
    const navigate = useNavigate(); // Hook to redirect user after adding quote

    const handleAddQuote = async (newQuote) => {
        try {
            await addQuote(newQuote); // Send data to backend
            alert('Quote added successfully!');
            navigate('/'); // Redirect to Home
        } catch (error) {
            alert('Failed to add quote.');
            console.error(error);
        }
    };

    return (
        <div className="add-quote-page">
            <AddQuoteForm onAdd={handleAddQuote} />
        </div>
    );
};

export default AddQuote;
