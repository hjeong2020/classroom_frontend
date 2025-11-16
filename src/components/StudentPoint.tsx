import { useState } from 'react'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle'
import axios from 'axios'
import { students_base_url } from '@/routes/Dashboard'
import { findObjectById, images } from '@/types/Model'
import StudentProfile from './StudentProfile'
import type { Student } from '@/types/Student'

interface StudentPointProps {
  student: Student;
  selectStudent: (studentId: number) => void; // New prop: callback to select a student
}

// const StudentPoint = ({ student }) => {
const StudentPoint: React.FC<StudentPointProps> = ({ student, selectStudent }) => {
  const [currentStudent, setCurrentStudent] = useState(student)
  
  const [point, setPoint] = useState(student.class_point)
  const increase_url = students_base_url + currentStudent.id + '/class/plus'
  const decrease_url = students_base_url + currentStudent.id + '/class/minus'
  const found_student = findObjectById(images, currentStudent.id)

  const increasePoint = async () => {
    setPoint(point + 1)
    const response = await axios.put(increase_url)
    console.log(response)
  }
  const decreasePoint = async () => {
    setPoint(point - 1)
    const response = await axios.put(decrease_url)
    console.log(response)
  }
  const handleStudentSelect = () => {
    selectStudent(student.id); // Call the parent's function with student.id
  };
  
  return (
    <div className="items-center justify-items-center" key={student.id}>
        <div className="*:rounded-full *:border*:px-2 *:py-0.5 ">
          <IconButton onClick={handleStudentSelect}>
        <img
          className="h-13 w-13 rounded-full align-middle"
          style={{ backgroundColor: 'lightblue' }}
          src={found_student.img_src}
          alt=""
        />
      </IconButton>
          <Typography variant="h6">
            {student.name}
          </Typography>
        </div>
        <Typography variant="h5">
          <IconButton onClick={increasePoint}>
            {/* <InsertEmoticonIcon color="primary" /> */}
            <AddCircleIcon color="primary" />
          </IconButton>
          {point}
          <IconButton onClick={decreasePoint}>
            <RemoveCircleIcon color="error" />
          </IconButton>
        </Typography>
        {'   '}
        &nbsp;
      
    </div>
  )
}
export default StudentPoint
