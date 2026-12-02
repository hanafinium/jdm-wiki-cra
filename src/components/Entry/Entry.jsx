import React from "react";

function Entry(props) {
  console.log(props);
  return (
    <div
      className="entry-card"
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "8px",
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
        backgroundColor: "white",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      }}
    >
      <a
        href={`/posts/${props.item.manufacturer_name}/${props.item.model_name}`}
        style={{ display: "block", textDecoration: "none", color: "inherit" }}
      >
        <div style={{ padding: "1.5rem" }}>
          <h4
            style={{
              margin: "0 0 0.5rem 0",
              fontSize: "1.25rem",
              color: "var(--color-text-primary)",
            }}
          >
            {props.item.manufacturer_name.toUpperCase()}{" "}
            {props.item.model_name.toUpperCase()}
          </h4>
          <p
            style={{
              margin: 0,
              fontSize: "0.9rem",
              color: "var(--color-text-secondary)",
            }}
          >
            Added on:{" "}
            {props.item?.created_at || props.item?.date
              ? Intl.DateTimeFormat("en-GB").format(
                  new Date(props.item.created_at || props.item.date),
                )
              : "N/A"}
          </p>
        </div>
      </a>
    </div>
  );
}

export default Entry;
