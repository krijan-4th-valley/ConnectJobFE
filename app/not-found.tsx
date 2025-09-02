"use client";
import Link from "next/link";

export default function NotFound(): JSX.Element {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1>404 - Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link href="/" className="home-link">
          Go back to Home
        </Link>
      </div>
      <style jsx>{`
        .not-found-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 2rem;
        }
        .not-found-content {
          text-align: center;
          max-width: 500px;
        }
        .not-found-content h1 {
          color: #e74c3c;
          margin-bottom: 1rem;
        }
        .not-found-content p {
          color: #666;
          margin-bottom: 2rem;
        }
        .home-link {
          background-color: #3498db;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 4px;
          text-decoration: none;
          transition: background-color 0.2s;
        }
        .home-link:hover {
          background-color: #2980b9;
        }
      `}</style>
    </div>
  );
}
