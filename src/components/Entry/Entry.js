import React from "react";

function Entry(props) {
  return (
    <div className="entry-card" style={{
      border: "1px solid var(--color-border)",
      borderRadius: "8px",
      overflow: "hidden",
      transition: "transform 0.2s, box-shadow 0.2s",
      backgroundColor: "white",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
    }}>
      <a
        href={`/posts/${props.item.maker}/${props.item.model}`}
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        <div style={{ padding: "1.5rem" }}>
          <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "1.25rem", color: "var(--color-text-primary)" }}>
            {props.item.maker.toUpperCase()} {props.item.model.toUpperCase()}
          </h4>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-secondary)" }}>
            Added on: {Intl.DateTimeFormat("en-GB").format(new Date(props.item.date))}
          </p>
        </div>
      </a>
    </div>
  );
}

export default Entry;
