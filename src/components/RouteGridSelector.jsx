// src/components/RouteGridSelector.jsx
import React from 'react';
import { GRID_DESTINATIONS } from '../utils/gridDestinations'; // Updated path
import './RouteGridSelector.css';

function RouteGridSelector({ selectedValue, onSelect }) {
  const leftColumn = GRID_DESTINATIONS.slice(0, 4);
  const rightColumn = GRID_DESTINATIONS.slice(4, 8);

  const GridItem = ({ id, name, subText, value }) => (
    <div
      key={id}
      className={`grid-item ${selectedValue === value ? 'selected' : ''}`}
      onClick={() => onSelect(value)}
    >
      <span className="main-text">{name}</span>
      {subText && <span className="sub-text">{subText}</span>}
    </div>
  );

  return (
    <div className="route-grid-container">
      <h3 className="grid-title">Starting Point</h3>
      <div className="destination-grid">
        <div className="grid-column left-column">
          {leftColumn.map((dest) => (
            <GridItem key={dest.id} {...dest} />
          ))}
        </div>
        <div className="grid-column right-column">
          {rightColumn.map((dest) => (
            <GridItem key={dest.id} {...dest} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default RouteGridSelector;