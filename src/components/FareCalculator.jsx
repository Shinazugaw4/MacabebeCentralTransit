import React, { useState, useMemo } from 'react';
import { ROUTES, DISCOUNT_RATE, formatCurrency } from '../utils/helpers';
import './fareCalculator.css';

function FareCalculator() {
  const [selectedRouteId, setSelectedRouteId] = useState('');
  const [totalPassengers, setTotalPassengers] = useState(1);
  const [discountedPassengers, setDiscountedPassengers] = useState(0);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);
  const [error, setError] = useState('');

  // Multiple passengers with different routes
  const [extraPassengers, setExtraPassengers] = useState([]);

  // NEW: Add passenger via separate screen
  const [isAddingPassenger, setIsAddingPassenger] = useState(false);
  const [newPassenger, setNewPassenger] = useState({
    routeId: '',
    totalPassengers: 1,
    discountedPassengers: 0
  });

  // Selected main route
  const selectedRoute = useMemo(
    () => ROUTES.find(r => r.id === parseInt(selectedRouteId)),
    [selectedRouteId]
  );

  // Fare calculation for main + extra passengers
  const {
    regularPassengers,
    discountedFare,
    totalFare,
    change
  } = useMemo(() => {
    if (!selectedRoute)
      return { regularPassengers: 0, discountedFare: 0, totalFare: 0, change: 0 };

    const routeFare = selectedRoute.fare;
    const regPass = Math.max(0, totalPassengers - discountedPassengers);
    const discFare = routeFare * (1 - DISCOUNT_RATE);
    let total = (regPass * routeFare) + (discountedPassengers * discFare);

    // Add fares from extra passengers
    extraPassengers.forEach(p => {
      const pRoute = ROUTES.find(r => r.id === parseInt(p.routeId));
      if (!pRoute) return;

      const pRouteFare = pRoute.fare;
      const pReg = Math.max(0, p.totalPassengers - p.discountedPassengers);
      const pDiscFare = pRouteFare * (1 - DISCOUNT_RATE);

      total += (pReg * pRouteFare) + (p.discountedPassengers * pDiscFare);
    });

    const cashChange = paymentAmount - total;

    return { regularPassengers: regPass, discountedFare: discFare, totalFare: total, change: cashChange };
  }, [selectedRoute, totalPassengers, discountedPassengers, paymentAmount, extraPassengers]);

  // Validate calculate button
  const handleCalculate = (e) => {
    e.preventDefault();
    setError('');
    setIsCalculated(false);

    if (!selectedRoute) return setError('Please select a valid route.');
    if (totalPassengers <= 0) return setError('Total passengers must be greater than zero.');
    if (discountedPassengers > totalPassengers)
      return setError('Invalid number of discounted passengers.');

    setIsCalculated(true);
  };

  // Validate payment
  const handlePayment = (e) => {
    e.preventDefault();
    if (paymentAmount < totalFare)
      return setError(`Insufficient payment. You still owe ${formatCurrency(totalFare - paymentAmount)}`);

    setError('');
  };

  // Reset all fields
  const handleReset = () => {
    setSelectedRouteId('');
    setTotalPassengers(1);
    setDiscountedPassengers(0);
    setPaymentAmount(0);
    setExtraPassengers([]);
    setIsAddingPassenger(false);
    setNewPassenger({ routeId: '', totalPassengers: 1, discountedPassengers: 0 });
    setIsCalculated(false);
    setError('');
  };

  // -----------------------------------------------
  // 🚨 NEW: ADD PASSENGER SCREEN
  // -----------------------------------------------
  if (isAddingPassenger) {
    return (
      <div className="fare-calculator passenger-screen">
        <h2>Add Passenger (Different Route)</h2>

        {error && <div className="error-message">❌ {error}</div>}

        <label>
          Select Route:
          <select
            value={newPassenger.routeId}
            onChange={(e) =>
              setNewPassenger({ ...newPassenger, routeId: e.target.value })
            }
          >
            <option value="" disabled>Select a Route</option>
            {ROUTES.map(route => (
              <option key={route.id} value={route.id}>
                {route.start} ➜ {route.end} ({formatCurrency(route.fare)})
              </option>
            ))}
          </select>
        </label>

        <label>
          Total Passengers:
          <input
            type="number"
            min="1"
            value={newPassenger.totalPassengers}
            onChange={(e) =>
              setNewPassenger({
                ...newPassenger,
                totalPassengers: parseInt(e.target.value) || 1
              })
            }
          />
        </label>

        <label>
          Discounted Passengers:
          <input
            type="number"
            min="0"
            max={newPassenger.totalPassengers}
            value={newPassenger.discountedPassengers}
            onChange={(e) =>
              setNewPassenger({
                ...newPassenger,
                discountedPassengers: parseInt(e.target.value) || 0
              })
            }
          />
        </label>

        <button
          onClick={() => {
            // ----------------- VALIDATION -----------------
            if (!newPassenger.routeId) {
              setError('Please select a route for the passenger.');
              return;
            }
            if (newPassenger.totalPassengers <= 0) {
              setError('Total passengers must be greater than zero.');
              return;
            }
            if (newPassenger.discountedPassengers > newPassenger.totalPassengers) {
              setError('Discounted passengers cannot exceed total passengers.');
              return;
            }
            // Clear error
            setError('');

            // Add passenger
            setExtraPassengers(prev => [
              ...prev,
              { id: prev.length + 1, ...newPassenger }
            ]);

            // Reset newPassenger form
            setNewPassenger({
              routeId: '',
              totalPassengers: 1,
              discountedPassengers: 0
            });

            setIsAddingPassenger(false);
          }}
        >
          Save Passenger
        </button>

        <button onClick={() => setIsAddingPassenger(false)}>Cancel</button>
      </div>
    );
  }

  // -----------------------------------------------
  // MAIN SCREEN
  // -----------------------------------------------
  return (
    <div className="fare-calculator">
      <h2>Welcome to MCT Bus!</h2>
      <h3>Macabebe Central Transit Hub</h3>

      {error && <div className="error-message">❌ {error}</div>}

      <form onSubmit={handleCalculate}>
        <h3>1. Select Your Route</h3>
        <select
          value={selectedRouteId}
          onChange={(e) => { setSelectedRouteId(e.target.value); setIsCalculated(false); }}
        >
          <option value="" disabled>Select a Route</option>
          {ROUTES.map(route => (
            <option key={route.id} value={route.id}>
              {route.start} ➜ {route.end} ({formatCurrency(route.fare)})
            </option>
          ))}
        </select>

        <h3>2. Passenger Details</h3>

        <label>
          Total Passengers:
          <input
            type="number"
            min="1"
            value={totalPassengers}
            onChange={(e) => {
              const value = parseInt(e.target.value) || 0;
              setTotalPassengers(value);
              if (value < discountedPassengers) setDiscountedPassengers(value);
              setIsCalculated(false);
            }}
          />
        </label>

        <label>
          Discounted Passengers:
          <input
            type="number"
            min="0"
            max={totalPassengers}
            value={discountedPassengers}
            onChange={(e) => setDiscountedPassengers(parseInt(e.target.value) || 0)}
          />
        </label>

        <h3>Additional Passengers</h3>

        <button
          type="button"
          onClick={() => setIsAddingPassenger(true)}
          className="add-passenger-btn"
        >
          ➕ Add Another Passenger
        </button>

        {extraPassengers.length > 0 && (
          <ul className="passenger-list">
            {extraPassengers.map((p, index) => {
              const r = ROUTES.find(r => r.id === parseInt(p.routeId));
              return (
                <li key={p.id}>
                  Passenger {index + 1}: {r.start} ➜ {r.end}  
                  ({p.totalPassengers} total, {p.discountedPassengers} discounted)
                </li>
              );
            })}
          </ul>
        )}

        <button type="submit" disabled={!selectedRoute}>Calculate Fare</button>
      </form>

      {isCalculated && selectedRoute && (
        <div className="fare-breakdown">
          <h3>FARE BREAKDOWN</h3>

          <p><strong>Main Route:</strong> {selectedRoute.start} ➜ {selectedRoute.end}</p>
          <p><strong>Total Fare:</strong> {formatCurrency(totalFare)}</p>

          <form onSubmit={handlePayment}>
            <h3>3. Payment</h3>
            <label>
              Payment:
              <input
                type="number"
                min={totalFare}
                step="0.01"
                value={paymentAmount || ''}
                onChange={(e) => setPaymentAmount(parseFloat(e.target.value) || 0)}
              />
            </label>
            <button type="submit" disabled={paymentAmount < totalFare}>
              Process Payment
            </button>
          </form>

          {(paymentAmount >= totalFare && totalFare > 0) && (
            <div className="ticket-summary">
              <h3>TICKET SUMMARY</h3>
              <p><strong>Total Fare:</strong> {formatCurrency(totalFare)}</p>
              <p><strong>Payment:</strong> {formatCurrency(paymentAmount)}</p>
              <p><strong>Change:</strong> {formatCurrency(change)}</p>
            </div>
          )}

          <button onClick={handleReset} className="reset-button">
            Start New Transaction
          </button>
        </div>
      )}
    </div>
  );
}

export default FareCalculator;
