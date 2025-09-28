import React, { useState } from 'react';
import rentals from '../../utils/designation.util';
import './TripsForm.css';

export default function TripsForm() {
    const [toDestination, setToDestination] = useState('');
    const [selectedRental, setSelectedRental] = useState(null);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!toDestination) {
            setError('Please select a destination!');
            setSelectedRental(null);
            return;
        }

        const rental = rentals.find(r => r.to === toDestination);
        if (rental) {
            setSelectedRental(rental);
            setError('');
        } else {
            setSelectedRental(null);
            setError('Destination not found!');
        }
    };

    return (
        <div className="trip-container">
            {/* Form Side */}
            <div className="form-card">
                <h2 className="form-title">Plan Your Trip</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>From</label>
                        <input type="text" value="Delhi" disabled />
                    </div>
                    <div className="form-group">
                        <label>To</label>
                        <select
                            value={toDestination}
                            onChange={(e) => setToDestination(e.target.value)}
                        >
                            <option value="">-- Select Destination --</option>
                            {rentals.map((r, index) => (
                                <option key={index} value={r.to}>{r.to}</option>
                            ))}
                        </select>
                    </div>
                    {error && <p className="error">{error}</p>}
                    <button type="submit">Show Details</button>
                    {selectedRental &&
                        <div className="rental-images">
                            <img src={selectedRental.img2} alt={selectedRental.heading} />
                        </div>
                    }

                </form>
            </div>

            {/* Details Side */}
            <div className="details-card">
                {selectedRental ? (
                    <>
                        <h2 className="rental-title">{selectedRental.heading}</h2>
                        <div className="rental-images">
                            <img src={selectedRental.img1} alt={selectedRental.heading} />
                        </div>
                        <div className="rental-info">
                            <p><strong>From:</strong> {selectedRental.from}</p>
                            <p><strong>To:</strong> {selectedRental.to}</p>
                            <p><strong>Price:</strong> ₹{selectedRental.price}</p>
                            <p><strong>Price Details:</strong> {selectedRental.priceDetails}</p>
                            <p className="rental-text">{selectedRental.text}</p>
                        </div>
                    </>
                ) : (
                    <div className="rental-text">
                        <p>Select a destination and click "Show Details" to see trip info.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
