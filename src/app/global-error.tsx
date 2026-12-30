"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-IN">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "48px 24px", textAlign: "center", color: "#1b1f3b" }}>
        <h1>Something went wrong</h1>
        <p>The site couldn&apos;t load. Please try again.</p>
        <button
          type="button"
          onClick={reset}
          style={{ height: 48, padding: "0 24px", borderRadius: 12, border: 0, background: "#3730a3", color: "#fff", fontSize: 16 }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
