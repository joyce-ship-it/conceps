import React from "react";
// this file was AI generated to showcase sidebar selection
const data = [
  {
    team: "Design Team",
    rating: 4.8,
    lastModified: "Feb 18, 2026",
    members: 6,
  },
  {
    team: "Engineering",
    rating: 4.5,
    lastModified: "Feb 20, 2026",
    members: 12,
  },
  {
    team: "Marketing",
    rating: 4.2,
    lastModified: "Feb 15, 2026",
    members: 4,
  },
  {
    team: "Product",
    rating: 4.9,
    lastModified: "Feb 21, 2026",
    members: 8,
  },
];

const stars = (rating) => {
  const full = Math.floor(rating);
  const decimal = rating - full;
  return (
    <span style={{ color: "#F4B942", fontSize: "0.85rem", letterSpacing: 1 }}>
      {"★".repeat(full)}
      {decimal >= 0.5 ? "½" : ""}
      <span style={{ color: "rgba(230,232,240,1)" }}>
        {"★".repeat(5 - full - (decimal >= 0.5 ? 1 : 0))}
      </span>
      <span
        style={{
          color: "rgba(75,86,117,1)",
          fontSize: "0.75rem",
          marginLeft: 6,
          fontWeight: 500,
        }}
      >
        {rating}
      </span>
    </span>
  );
};

export default function TeamTable() {
  return (
    <div style={{ overflowX: "auto", paddingTop: "4rem", width: "100%" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontFamily: "inherit",
        }}
      >
        <thead>
          <tr>
            {["Team", "Rating", "Last Modified", "Members"].map((h) => (
              <th
                key={h}
                style={{
                  padding: "12px 16px",
                  textAlign: "left",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "rgba(75,86,117,1)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "1px solid rgba(230,232,240,1)",
                  background: "#fff",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              style={{
                borderBottom: "1px solid rgba(230,232,240,1)",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(230,232,240,0.3)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              <td
                style={{
                  padding: "14px 16px",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  color: "rgba(17,27,55,1)",
                }}
              >
                {row.team}
              </td>
              <td style={{ padding: "14px 16px" }}>{stars(row.rating)}</td>
              <td
                style={{
                  padding: "14px 16px",
                  fontSize: "0.813rem",
                  color: "rgba(75,86,117,1)",
                }}
              >
                {row.lastModified}
              </td>
              <td style={{ padding: "14px 16px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "rgba(230,232,240,0.6)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "rgba(17,27,55,1)",
                  }}
                >
                  {row.members}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
