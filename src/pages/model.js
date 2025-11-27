import React from "react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import EngineDetails from "../components/EngineDetails/EngineDetails.js";
// import { ObjectId } from "mongodb";
//import { useNavigate } from 'react-router-dom';

function Model() {
  const [modelData, setModelData] = useState({});
  const [engineCode, setEngineCode] = useState("");
  const [engineData, setEngineData] = useState({});
  const [editMode, setEditMode] = useState(false);
  const { brandId, modelId } = useParams();
  const { register, handleSubmit } = useForm();
  //const navigate = useNavigate();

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

  const onSubmit = async (edits, id = modelData._id) => {
    console.log(edits);
    try {
      const response = await fetch(`/api/posts/${brandId}/${modelId}`, {
        method: "PUT",
        body: { ...edits, _id: id },
      });
      console.log(response);
      setEditMode(false);
    } catch (error) {
      console.log({ error });
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/posts/${brandId}/${modelId}`, {
        method: "DELETE",
        body: JSON.stringify({ id: "" }), // DELETE POSSIBLY DOES NOT SEND BODY CONTENT IN THE REQUEST, ALTERNATIVELY I CAN APPEND THE ID OR THE DELETE BY MODELCODE/ENGINECODE
      });
      console.log(response);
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
          <EngineDetails modelData={modelData} engineCode={engineCode} />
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
