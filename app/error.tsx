"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps): JSX.Element {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="error-container">
      <div className="error-content">
        <h2>Something went wrong!</h2>
        <p>We're sorry, but something unexpected happened. Please try again.</p>
        <button onClick={reset} className="retry-button">
          Try again
        </button>
      </div>
      <style jsx>{`
        .error-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 2rem;
        }
        .error-content {
          text-align: center;
          max-width: 500px;
        }
        .error-content h2 {
          color: #e74c3c;
          margin-bottom: 1rem;
        }
        .error-content p {
          color: #666;
          margin-bottom: 2rem;
        }
        .retry-button {
          background-color: #3498db;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1rem;
          transition: background-color 0.2s;
        }
        .retry-button:hover {
          background-color: #2980b9;
        }
      `}</style>
    </div>
  );
}
