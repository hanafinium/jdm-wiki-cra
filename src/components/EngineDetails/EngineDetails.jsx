function EngineDetails({ modelData, engineCode }) {
  // console.log("model data:", modelData, engineCode);
  const engine = modelData.engines.find(
    (engine) => engine.engine_code === engineCode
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
          <Row label="Engine Code" value={engine.engine_code} />
          <Row label="Displacement" value={`${engine.displacement} cc`} />
          <Row label="Horsepower" value={`${engine.horsepower} hp`} />
          <Row label="Torque" value={`${engine.torque} Nm`} />
          <Row label="Cylinders" value={engine.cylinders} />
          <Row label="Configuration" value={engine.configuration} />
        </tbody>
      </table>
    </div>
  );
}

export default EngineDetails;
