import React from 'react';
import './Timer.css';

class Timer extends React.Component {
  render() {
    return (
      <div className="timer-container">
        <p className="timer-text">
          Time since mount: <strong>{this.props.timeElapsed}</strong> seconds
        </p>
      </div>
    );
  }
}

export default Timer;
