import React, { useState } from 'react';
import STYLES from './App.scss';

const App = () => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  return (
    <div className={STYLES.App}>
      <header className={STYLES.App__header}>
        <div className={STYLES.App__header_inner}>
          <h1 className={STYLES.App__heading}>Flight Schedule</h1>
        </div>
      </header>
      <main className={STYLES.App__main}>
        <p className={STYLES.App__text}>
          Select your travel date:
        </p>
        <div className={STYLES.App__date_picker}>
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            min={new Date().toISOString().split('T')[0]}
            max={new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
            className={STYLES.App__date_input}
          />
        </div>
        <button 
          className={STYLES.App__button}
          onClick={() => alert('It works!')}
        >
          Continue
        </button>
      </main>
    </div>
  );
};

export default App;
