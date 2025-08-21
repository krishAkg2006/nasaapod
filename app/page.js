"use client";
import { useState, useEffect } from "react";

const NASA_API_KEY = "p6CYulPEjgAlBtvMKkIDAEULz7FV6bMY1eMwJIM4"; // Replace with your NASA API key

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

export default function Home() {
  const [date, setDate] = useState(new Date());
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch APOD data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      setApod(null);
      try {
        const response = await fetch(
          `https://api.nasa.gov/planetary/apod?date=${formatDate(date)}&api_key=${NASA_API_KEY}`
        );
        if (!response.ok) throw new Error("Failed to fetch image.");
        const data = await response.json();
        setApod(data);
      } catch (err) {
        setError(err.message || "Something went wrong!");
      }
      setLoading(false);
    };
    fetchData();
  }, [date]);

  const prevDay = () => {
    setDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() - 1);
      return d;
    });
  };

  const nextDay = () => {
    setDate((prev) => {
      const d = new Date(prev);
      d.setDate(d.getDate() + 1);
      // Do not allow future dates
      return d > new Date() ? prev : d;
    });
  };

  return (
    <main>
      <h1>NASA Astronomy Picture of the Day</h1>
      <div className="nav-buttons">
        <button onClick={prevDay}>Previous</button>
        <button onClick={nextDay} disabled={formatDate(date) === formatDate(new Date())}>
          Next
        </button>
      </div>
      {loading && <p className="loading">Loading space image...</p>}
      {error && <p className="error">{error}</p>}
      {apod && !loading && (
        <article className="apod">
          <h2>{apod.title}</h2>
          <p className="date">{apod.date}</p>
          {apod.media_type === "image" ? (
            <img src={apod.url} alt={apod.title} className="space-image" />
          ) : (
            <iframe
              src={apod.url}
              title="APOD Video"
              frameBorder="0"
              allow="encrypted-media"
              allowFullScreen
              className="space-image"
            />
          )}
          <p className="explanation">{apod.explanation}</p>
        </article>
      )}
      <style jsx>{`
        main {
          max-width: 700px;
          margin: 40px auto;
          padding: 20px 16px;
          background: #121c2d;
          color: #f5f6fa;
          border-radius: 12px;
          font-family: system-ui, sans-serif;
        }
        h1 {
          text-align: center;
        }
        .nav-buttons {
          display: flex;
          justify-content: center;
          margin: 18px 0;
        }
        button {
          background: #1e50a2;
          color: #fff;
          border: none;
          border-radius: 6px;
          padding: 10px 18px;
          margin: 0 10px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.2s;
        }
        button:disabled {
          background: #4a5568;
          cursor: not-allowed;
        }
        .loading,
        .error {
          text-align: center;
          margin-top: 14px;
          padding: 6px;
          border-radius: 8px;
        }
        .loading {
          color: #fff;
          background: #203354;
        }
        .error {
          color: #ffb4b4;
          background: #321b28;
        }
        .apod {
          margin-top: 24px;
          text-align: center;
        }
        .apod .date {
          font-size: 0.98em;
          color: #cfd9e9;
        }
        .space-image {
          margin: 18px 0;
          width: 100%;
          max-height: 400px;
          object-fit: contain;
          border-radius: 10px;
          background: #1b283e;
        }
        .explanation {
          margin-top: 20px;
          text-align: left;
          color: #e9eef4;
        }
        @media (max-width: 600px) {
          main {
            padding: 9px 2px;
          }
          .space-image {
            max-height: 220px;
          }
        }
      `}</style>
    </main>
  );
}
