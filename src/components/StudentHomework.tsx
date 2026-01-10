import React, { useState } from 'react'
import Typography from '@mui/material/Typography'
import axios from 'axios'
import IconButton from '@mui/material/IconButton'
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore'
import AddHomeWorkIcon from '@mui/icons-material/AddHomeWork'
import type { Student } from '../types/Student'
import { students_base_url } from '@/routes/Dashboard'

interface StudentHomeworkProps {
  student: Student
}

const StudentHomework: React.FC<StudentHomeworkProps> = ({ student }) => {
  const [currentStudent, setCurrentStudent] = useState(student)
  const [point, setPoint] = useState(currentStudent.homework_points)
  const increase_hw_url =
    students_base_url + currentStudent.id + '/homework/plus'
  const decrease_hw_url =
    students_base_url + currentStudent.id + '/homework/minus'

  const increasePoint = async () => {
    setPoint(point + 1)

    const response = await axios.put(increase_hw_url)
    console.log(response)
  }
  const decreasePoint = async () => {
    setPoint(point - 1)
    const response = await axios.put(decrease_hw_url)
    console.log(response)
  }
  let concatenatedString = ''

  for (let i = 0; i < point; i++) {
    concatenatedString += '😃'
  }
  return (
    <>
      <Typography variant="h5" gutterBottom>
        <IconButton onClick={decreasePoint}>
          <SettingsBackupRestoreIcon color="action" fontSize="large" />
        </IconButton>{' '}
        <strong style={{ color: 'black' }}>{currentStudent.name}{' '}
         {point} </strong>
        <IconButton onClick={increasePoint}>
          <AddHomeWorkIcon color='primary' fontSize="large" />
        </IconButton>
        {concatenatedString}
      </Typography>
    </>
  )
}

export default StudentHomework
