import React, { useState } from "react";
import { TextField, Button, Stack, Typography, Paper } from "@mui/material";

const StudentForm = ({ initialData, onSubmit, onCancel }) => {
  const [student, setStudent] = useState(initialData);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  return (
    <Paper sx={{ padding: 3 }}>
      <Typography variant="h5" gutterBottom>
        {student.id ? "Edit Student" : "Add Student"}
      </Typography>

      <Stack spacing={2}>
        <TextField label="Name" name="name" value={student.name} onChange={handleChange} />
        <TextField label="Section" name="section" value={student.section} onChange={handleChange} />
        <TextField label="Marks" name="marks" value={student.marks} onChange={handleChange} />
        <TextField label="Grade" name="grade" value={student.grade} onChange={handleChange} />

        <Stack direction="row" spacing={2}>
          <Button variant="contained" onClick={() => onSubmit(student)}>Save</Button>
          <Button variant="outlined" onClick={onCancel}>Cancel</Button>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default StudentForm;
