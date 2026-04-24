import { useState } from "react";
import "./App.css";

function App() {
  const [letter, setLetter] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [ticketNumber, setTicketNumber] = useState("");

  const reasonText =
    reason === "wrong-ticket"
      ? "the ticket was issued by mistake"
      : reason === "paid-parking"
      ? "parking was already paid"
      : reason === "sign-issue"
      ? "the signs were unclear or missing"
      : "there are valid grounds to dispute this ticket";

  const nextStep =
    reason === "paid-parking"
      ? "Attach proof of payment, such as a receipt, app screenshot, or payment confirmation."
      : reason === "sign-issue"
      ? "Take photos of the parking signs or the area where the signs were unclear or missing."
      : reason === "wrong-ticket"
      ? "Attach any evidence showing the ticket was issued by mistake."
      : "Attach any supporting evidence if available.";

  return (
    <main className="app">
      <section className="hero">
        <p className="hero__badge">Simple letter tool</p>

        <h1 className="hero__title">Fight Your Parking Ticket</h1>

        <p className="hero__subtitle">
          Generate a letter and learn how to challenge your ticket properly.
        </p>

        <div className="card">
          <h2 className="card__title">Start your letter</h2>

          <p className="card__text">
            Fill out a short form and get a ready-to-use letter.
          </p>

          <input
            className="input"
            type="text"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            className="input"
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <input
            className="input"
            type="text"
            placeholder="Ticket number"
            value={ticketNumber}
            onChange={(e) => setTicketNumber(e.target.value)}
          />

          <input
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            className="input"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          >
            <option value="">Select reason</option>
            <option value="wrong-ticket">Ticket issued by mistake</option>
            <option value="paid-parking">Parking was paid</option>
            <option value="sign-issue">Unclear or missing signs</option>
            <option value="other">Other</option>
          </select>

          <textarea
            className="input"
            placeholder="Extra details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <p style={{ fontSize: "14px", color: "#64748b", margin: "8px 0" }}>
            Takes less than 2 minutes. No legal knowledge needed.
          </p>

          <button
            className="primary-button"
            type="button"
            onClick={() =>
              setLetter(`${fullName || "Your Name"}
${address || "Your Address"}
            
${date || "Date"}

Subject: Parking Ticket Dispute${
                ticketNumber ? ` (Ticket #${ticketNumber})` : ""
              }


Dear Sir or Madam,
            
I am writing to dispute the parking ticket${
                ticketNumber ? ` (Ticket #${ticketNumber})` : ""
              } referenced above.
I believe this ticket was issued unfairly because ${reasonText}.
${details ? `\n\nAdditional details:\n${details}` : ""}

I respectfully request that this ticket be reviewed and dismissed if found to be issued in error.
Thank you for your time and consideration.
            
Sincerely,
${fullName || "Your Name"}`)
            }
          >
            Generate Letter
          </button>

          <div className="result">
            <h3>Your Letter</h3>

            <pre className="result__text">
              {letter || "Your generated letter will appear here..."}
            </pre>
          </div>

          <button
            className="primary-button"
            type="button"
            onClick={() => navigator.clipboard.writeText(letter)}
          >
            Copy Letter
          </button>

          <div className="result">
            <h3>What to do next</h3>

            <p
              style={{
                fontSize: "14px",
                color: "#64748b",
                marginBottom: "8px",
              }}
            >
              These steps are commonly used when submitting a parking ticket
              dispute.
            </p>

            <ul>
              <li>
                Submit this letter through your city's parking ticket website
              </li>
              <li>{nextStep}</li>
              <li>Make sure to submit within the allowed time period</li>
            </ul>
          </div>
        </div>

        <p className="disclaimer">
          This tool provides general templates, not legal advice.
        </p>
      </section>
    </main>
  );
}

export default App;
