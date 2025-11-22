import React from "react";

function EngineDetails({ modelData, engineCode }) {
  const engine = modelData.engine.find(
    (engine) => engine.engineCode === engineCode
  );

  const Row = ({ label, value }) => (
    <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
      <td style={{ padding: "1rem", fontWeight: "600", width: "40%", color: "var(--color-text-primary)" }}>{label}</td>
      <td style={{ padding: "1rem", color: "var(--color-text-secondary)" }}>{value}</td>
    </tr>
  );

  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: "8px",
      border: "1px solid var(--color-border)",
      overflow: "hidden"
    }}>
      <div style={{
        padding: "1rem 1.5rem",
        backgroundColor: "var(--color-surface)",
        borderBottom: "1px solid var(--color-border)"
      }}>
        <h3 style={{ margin: 0, fontSize: "1.25rem" }}>Performance Specifications</h3>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          <Row label="Engine Code" value={engine.engineCode} />
          <Row label="Displacement" value={`${engine.engineDisplacement} cc`} />
          <Row label="Horsepower" value={`${engine.engineHP} hp`} />
          <Row label="Torque" value={`${engine.engineTorque} Nm`} />
          <Row label="Cylinders" value={engine.cylinders} />
          <Row label="Configuration" value={engine.engineConfiguration} />
        </tbody>
      </table>
    </div>
  );
}

export default EngineDetails;
