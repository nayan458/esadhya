import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Select, MenuItem } from "@mui/material";
import { API_URL } from "../../../config";

const ChildSelectionPage = () => {
  const [children, setChildren] = useState([]); // Stores the list of children fetched from the backend
  const [selectedChild, setSelectedChild] = useState(""); // Stores the selected child's name
  const [selectedChildData, setSelectedChildData] = useState(null); // Stores full selected child info
  const navigate = useNavigate();

  // Fetch children from the backend on component mount
  useEffect(() => {
    async function fetchChildren() {
      try {
        // const response = await fetch("http://localhost:8081/api/mdps/children");
        const response = await fetch(`${API_URL}/api/registrations`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setChildren(data); // Update the children state with the fetched data
      } catch (error) {
        console.error("Error fetching children:", error);
        alert("Failed to fetch children. Please check the backend connection.");
      }
    }

    fetchChildren();
  }, []);

  const handleChildSelection = (childName) => {
    console.log(childName);
    setSelectedChild(childName);
    // const child = children.find((c) => c.name === childName);
    const child = children.find((c) => c.fullname === childName);
    setSelectedChildData(child || null);
  };

  const handleSubmit = () => {
    if (!selectedChildData) {
      alert("Please select a valid child.");
      return;
    }

    navigate("/dashboard/mdps", {
      state: {
        // selectedChildName: selectedChildData.name,
        selectedChildName: selectedChildData.fullname,
        childId: selectedChildData.id,
      },
    });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Box
        sx={{
          width: "50%",
          padding: "20px",
          backgroundColor: "#d0e2ee",
          borderRadius: "10px",
          boxShadow: "0px 4px 10px rgba(233, 216, 216, 0.1)",
          textAlign: "center",
        }}
      >
        <Typography variant="h5" sx={{ marginBottom: "20px" }}>
          Please select the following details
        </Typography>
        <Typography
          variant="h6"
          sx={{ marginBottom: "10px", textAlign: "left" }}
        >
          Select Child
        </Typography>
        <Select
          value={selectedChild}
          onChange={(e) => handleChildSelection(e.target.value)}
          displayEmpty
          fullWidth
          sx={{ marginBottom: "20px" }}
        >
          <MenuItem value="">-- Select --</MenuItem>
          {children.length > 0 ? (
            children.map((child) => (
              // <MenuItem key={child.id} value={child.name}>
              //   {child.name}
              // </MenuItem>
              <MenuItem key={child.id} value={child.fullname}>
                {child.fullname}
              </MenuItem>
            ))
          ) : (
            <MenuItem disabled>Loading children...</MenuItem>
          )}
        </Select>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{ backgroundColor: "#00796b", color: "#fff" }}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default ChildSelectionPage;
