import React from "react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import EngineDetails from "../components/EngineDetails/EngineDetails.js";
// import { ObjectId } from "mongodb";
import { useNavigate } from 'react-router-dom';

function Model() {
  const [modelData, setModelData] = useState({});
  const [engineCode, setEngineCode] = useState("");
  const [engineData, setEngineData] = useState({});
  const [editMode, setEditMode] = useState(false);
  const { brandId, modelId } = useParams();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const handleEngineChange = (e) => {
    const selectedEngineCode = e.target.value;
    setEngineCode(selectedEngineCode);

    // Append engine code to the current URL
    //if (selectedEngineCode) {
    //navigate(`/posts/${modelData.maker}/${modelData.model}/${selectedEngineCode}`, { replace: false });
    //}
  };

  useEffect(() => {
    const getModelData = async () => {
      try {
        await fetch(`/api/posts/${brandId}/${modelId}`, {
          method: "GET",
        })
          .then((resp) => resp.json())
          .then((json) => {
            setModelData(json);
          });
      } catch (error) {
        console.error(error);
      }
    };
    getModelData();
  }, [brandId, modelId]);

  const onSubmit = async (edits) => {
    // edits contains the form data
    // We need to update the specific engine in the engines array
    const engineIndex = modelData.engine.findIndex(e => e.engineCode === engineCode);
    if (engineIndex === -1) return;

    const updatedEngine = { ...modelData.engine[engineIndex], ...edits };
    const updatedEngines = [...modelData.engine];
    updatedEngines[engineIndex] = updatedEngine;

    try {
      const response = await fetch(`/api/posts/${modelData._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ engine: updatedEngines }),
      });

      if (response.ok) {
        setModelData(prev => ({ ...prev, engine: updatedEngines }));
        setEditMode(false);
      } else {
        console.error("Failed to update");
      }
    } catch (error) {
      console.log({ error });
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;

    try {
      const response = await fetch(`/api/posts/${modelData._id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        navigate("/");
      } else {
        console.error("Failed to delete");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="model-page container" style={{ padding: "3rem 1rem" }}>
      <div style={{
        borderBottom: "1px solid var(--color-border)",
        paddingBottom: "1.5rem",
        marginBottom: "2rem"
      }}>
        <h2 style={{
          fontSize: "2.5rem",
          margin: 0,
          color: "var(--color-text-primary)"
        }}>
          {modelData?.maker?.toUpperCase()} <span style={{ color: "var(--color-accent)" }}>{modelData?.model?.toLowerCase()}</span>
        </h2>
        <p style={{ margin: "0.5rem 0 0 0", color: "var(--color-text-secondary)" }}>
          Technical Specifications & Engine Data
        </p>
      </div>

      <section>
        <h3 style={{ marginBottom: "1.5rem" }}>Select Engine Configuration</h3>

        <div style={{ marginBottom: "2rem" }}>
          <select
            onChange={(e) => setEngineCode(e.target.value)}
            value={engineCode}
            style={{
              padding: "0.75rem 1rem",
              fontSize: "1rem",
              border: "1px solid var(--color-border)",
              borderRadius: "4px",
              backgroundColor: "white",
              color: "var(--color-text-primary)",
              minWidth: "200px",
              cursor: "pointer",
              outline: "none"
            }}
          >
            <option value="">-- Select Engine --</option>
            {modelData?.engine?.map((engine) => (
              <option key={engine.engineCode} value={engine.engineCode}>
                {engine.engineCode}
              </option>
            ))}
          </select>
        </div>

        {engineCode !== "" ? (
          <div>
            {editMode ? (
              <form onSubmit={handleSubmit(onSubmit)} style={{
                backgroundColor: "white",
                padding: "1.5rem",
                borderRadius: "8px",
                border: "1px solid var(--color-border)"
              }}>
                <h4 style={{ marginTop: 0, marginBottom: "1rem" }}>Edit Engine Details</h4>

                {(() => {
                  const engine = modelData.engine.find(e => e.engineCode === engineCode);
                  return (
                    <div key={engineCode}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                        <div>
                          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Cylinders</label>
                          <input
                            {...register("cylinders")}
                            defaultValue={engine.cylinders}
                            type="number"
                            style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--color-border)", borderRadius: "4px" }}
                          />
                        </div>
                        <div>
                          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Configuration</label>
                          <select
                            {...register("engineConfiguration")}
                            defaultValue={engine.engineConfiguration}
                            style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--color-border)", borderRadius: "4px", backgroundColor: "white" }}
                          >
                            <option value="inline">Inline</option>
                            <option value="v-shape">V-Shape</option>
                            <option value="w-shape">W-Shape</option>
                            <option value="boxer">Boxer</option>
                            <option value="rotary">Rotary</option>
                          </select>
                        </div>
                      </div>

                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Displacement (cc)</label>
                        <input
                          {...register("engineDisplacement")}
                          defaultValue={engine.engineDisplacement}
                          type="number"
                          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--color-border)", borderRadius: "4px" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Horsepower</label>
                        <input
                          {...register("engineHP")}
                          defaultValue={engine.engineHP}
                          type="number"
                          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--color-border)", borderRadius: "4px" }}
                        />
                      </div>
                      <div style={{ marginBottom: "1rem" }}>
                        <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>Torque (Nm)</label>
                        <input
                          {...register("engineTorque")}
                          defaultValue={engine.engineTorque}
                          type="number"
                          style={{ width: "100%", padding: "0.5rem", border: "1px solid var(--color-border)", borderRadius: "4px" }}
                        />
                      </div>
                      <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                        <button type="submit" className="btn btn-primary">Save Changes</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setEditMode(false)}>Cancel</button>
                      </div>
                    </div>
                  )
                })()}
              </form>
            ) : (
              <div>
                <EngineDetails modelData={modelData} engineCode={engineCode} />
                <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
                  <button
                    onClick={() => setEditMode(true)}
                    style={{
                      padding: "0.75rem 1.5rem",
                      fontSize: "1rem",
                      backgroundColor: "var(--color-primary)",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "500"
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    style={{
                      padding: "0.75rem 1.5rem",
                      fontSize: "1rem",
                      backgroundColor: "var(--color-danger, #dc3545)", // Fallback to red if var not defined
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "500"
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{
            padding: "3rem",
            textAlign: "center",
            backgroundColor: "var(--color-surface)",
            borderRadius: "8px",
            color: "var(--color-text-secondary)"
          }}>
            Please select an engine code above to view specifications.
          </div>
        )}
      </section>
    </div>
  );
}

export default Model;
