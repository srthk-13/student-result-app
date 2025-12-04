import React from "react";
import { Typography, Button, Paper, Stack } from "@mui/material";

const StudentDetails = ({ student, onBack }) => {
  return (
    <Paper sx={{ padding: 3 }}>
      <Typography variant="h5" gutterBottom>Student Details</Typography>

      <Typography><strong>Name:</strong> {student.name}</Typography>
      <Typography><strong>Section:</strong> {student.section}</Typography>
      <Typography><strong>Marks:</strong> {student.marks}</Typography>
      <Typography><strong>Grade:</strong> {student.grade}</Typography>

      <Stack marginTop={2}>
        <Button variant="contained" onClick={onBack}>Back</Button>
      </Stack>
    </Paper>
  );
};

export default StudentDetails;
