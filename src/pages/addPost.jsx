import React, { useState } from "react";
import Swal from "sweetalert2";

function AddPost() {
  const [maker, setMaker] = useState("");
  const [model, setModel] = useState("");
  const [modelCode, setModelCode] = useState("");
  const [engineCode, setEngineCode] = useState("");
  const [engineDisplacement, setEngineDisplacement] = useState("");
  const [engineHP, setEngineHP] = useState("");
  const [engineTorque, setEngineTorque] = useState("");
  const [cylinders, setCylinders] = useState("");
  const [engineConfiguration, setEngineConfiguration] = useState("");

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    await fetch(`/api/posts/add`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        maker,
        model,
        modelCode,
        engine: [
          {
            engineCode,
            engineDisplacement,
            engineHP,
            engineTorque,
            cylinders,
            engineConfiguration,
          },
        ],
      }),
    }).then((res) => {
      res.json();
      if (res.status === 201) {
        Swal.fire("SweetAlert2 is working!");
      } else {
        Swal.fire("Unable to submit. Please try again.");
      }
    });

    setMaker("");
    setModel("");
    setModelCode("");
    setEngineCode("");
    setEngineDisplacement("");
    setEngineHP("");
    setEngineTorque("");
    setCylinders("");
    setEngineConfiguration("");

    // setTimeout(() => {
    //   window.location = "http://localhost:3000/";
    // }, 3000);
  };
  const inputStyle = {
    width: "100%",
    padding: "0.75rem",
    fontSize: "1rem",
    border: "1px solid var(--color-border)",
    borderRadius: "4px",
    outline: "none",
    marginBottom: "1rem",
    boxSizing: "border-box"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "500",
    color: "var(--color-text-primary)"
  };

  const sectionTitleStyle = {
    fontSize: "1.25rem",
    borderBottom: "1px solid var(--color-border)",
    paddingBottom: "0.5rem",
    marginBottom: "1.5rem",
    marginTop: "0.5rem",
    color: "var(--color-text-primary)"
  };

  return (
    <div className="container" style={{ padding: "3rem 1rem", maxWidth: "800px" }}>
      <div style={{
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        border: "1px solid var(--color-border)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "2rem", fontSize: "2rem" }}>Add New Entry</h2>

        <form className="add-form" onSubmit={handleSubmit}>

          {/* Car Details Section */}
          <div style={{ marginBottom: "2rem" }}>
            <h3 style={sectionTitleStyle}>Car Details</h3>

            <div style={{ marginBottom: "1rem" }}>
              <label style={labelStyle}>Maker</label>
              <select
                name="makers"
                onChange={(ev) => setMaker(ev.target.value)}
                required
                style={{ ...inputStyle, backgroundColor: "white" }}
                value={maker}
              >
                <option value="">-- Select Maker --</option>
                <option value="honda">Honda</option>
                <option value="toyota">Toyota</option>
                <option value="mitsubishi">Mitsubishi</option>
                <option value="nissan">Nissan</option>
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={labelStyle}>Model Name</label>
                <input
                  type="text"
                  placeholder="e.g. Civic"
                  value={model}
                  onChange={(ev) => setModel(ev.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Model Code</label>
                <input
                  type="text"
                  placeholder="e.g. EK9"
                  value={modelCode}
                  onChange={(ev) => setModelCode(ev.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
            </div>
          </div>

          {/* Engine Details Section */}
          <div style={{ marginBottom: "2rem" }}>
            <h3 style={sectionTitleStyle}>Engine Specifications</h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={labelStyle}>Engine Code</label>
                <input
                  type="text"
                  placeholder="e.g. B16B"
                  value={engineCode}
                  onChange={(ev) => setEngineCode(ev.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Configuration</label>
                <select
                  name="configuration"
                  value={engineConfiguration}
                  onChange={(ev) => setEngineConfiguration(ev.target.value)}
                  required
                  style={{ ...inputStyle, backgroundColor: "white" }}
                >
                  <option value="">-- Select Config --</option>
                  <option value="inline">Inline</option>
                  <option value="v-shape">V-Shape</option>
                  <option value="w-shape">W-Shape</option>
                  <option value="boxer">Boxer</option>
                  <option value="rotary">Rotary</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={labelStyle}>Displacement (cc)</label>
                <input
                  type="number"
                  placeholder="e.g. 1595"
                  value={engineDisplacement}
                  onChange={(ev) => setEngineDisplacement(ev.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Cylinders</label>
                <input
                  type="number"
                  placeholder="e.g. 4"
                  value={cylinders}
                  onChange={(ev) => setCylinders(ev.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={labelStyle}>Horsepower (hp)</label>
                <input
                  type="number"
                  placeholder="e.g. 185"
                  value={engineHP}
                  onChange={(ev) => setEngineHP(ev.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Torque (Nm)</label>
                <input
                  type="number"
                  placeholder="e.g. 160"
                  value={engineTorque}
                  onChange={(ev) => setEngineTorque(ev.target.value)}
                  required
                  style={inputStyle}
                />
              </div>
            </div>
          </div>

          <button
            className="btn btn-primary"
            type="submit"
            style={{
              width: "100%",
              padding: "1rem",
              fontSize: "1.1rem",
              marginTop: "1rem"
            }}
          >
            Submit Entry
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPost;
