import { useState } from "react";

export default function App() {
  const [notifications] = useState([
    { type: "Placement", message: "Apple Inc. hiring" },
    { type: "Placement", message: "TSMC hiring" },
    { type: "Placement", message: "Nvidia Corporation hiring" },
    { type: "Placement", message: "Visa Inc. hiring" },
    { type: "Placement", message: "PayPal hiring" },
    { type: "Result", message: "Mid-sem results released" },
    { type: "Result", message: "Project review completed" },
    { type: "Event", message: "Farewell scheduled next week" }
  ]);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>Notifications</h2>

      {notifications.map((n, i) => (
        <div key={i} style={{
          margin: "10px 0",
          padding: "15px",
          borderRadius: "10px",
          background: "#f5f5f5"
        }}>
          <b>{n.type}</b>
          <p>{n.message}</p>
        </div>
      ))}
    </div>
  );
}
