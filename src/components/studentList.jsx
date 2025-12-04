import React from "react";
import {
  Button,
  TextField,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
  Typography
} from "@mui/material";

const StudentList = ({ students, onAdd, onEdit, onDelete, onView, search, onSearchChange, onSortChange }) => {
  return (
    <div>
      <Typography variant="h4" gutterBottom>Student Management</Typography>

      <Stack direction="row" spacing={2} marginBottom={2}>
        <TextField
          label="Search by name or section"
          variant="outlined"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          fullWidth
        />

        <Select
          displayEmpty
          defaultValue=""
          onChange={(e) => onSortChange(e.target.value)}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">Sort By</MenuItem>
          <MenuItem value="name-asc">Name (A → Z)</MenuItem>
          <MenuItem value="name-desc">Name (Z → A)</MenuItem>
          <MenuItem value="marks-asc">Marks (Low → High)</MenuItem>
          <MenuItem value="marks-desc">Marks (High → Low)</MenuItem>
        </Select>

        <Button variant="contained" color="primary" onClick={onAdd}>
          Add Student
        </Button>
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ background: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "white" }}>Name</TableCell>
              <TableCell sx={{ color: "white" }}>Section</TableCell>
              <TableCell sx={{ color: "white" }}>Marks</TableCell>
              <TableCell sx={{ color: "white" }}>Grade</TableCell>
              <TableCell sx={{ color: "white" }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {students.map(student => (
              <TableRow key={student.id}>
                <TableCell>{student.name}</TableCell>
                <TableCell>{student.section}</TableCell>
                <TableCell>{student.marks}</TableCell>
                <TableCell>{student.grade}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button size="small" variant="outlined" onClick={() => onView(student.id)}>View</Button>
                    <Button size="small" variant="contained" color="warning" onClick={() => onEdit(student)}>Edit</Button>
                    <Button size="small" variant="contained" color="error" onClick={() => onDelete(student.id)}>Delete</Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}

            {students.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No Students Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default StudentList;
