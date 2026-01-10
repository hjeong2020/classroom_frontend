import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import InterestsIcon from '@mui/icons-material/Interests'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import axios from 'axios'
import { useState } from 'react'
import NoAccountsIcon from '@mui/icons-material/NoAccounts'
import type { Student } from '../types/Student'
import StudentPoint from '@/components/StudentPoint'
import ScoreChartTotalPoints from '@/components/ScoreChartTotalPoints'
import ScoreChartHomeworkPoints from '@/components/ScoreChartHomeworkPoints'
import ChartHomeworkPoint from '@/components/ChartHomeworkPoint'
import ChartBoth from '@/components/ChartBoth'
import { findObjectById } from '@/types/Model'
import StudentProfile from '@/components/StudentProfile'

export const Route = createFileRoute('/Dashboard')({
  component: RouteComponent,
})

export const students_base_url = 'http://127.0.0.1:8000/students/'

function RouteComponent() {
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(
    null,
  )
  const [isSelected, setIsSelected] = useState(false)

  const reset_point = async () => {
    const response = await axios.put(students_base_url)
    console.log(response)
    window.location.href = window.location.href
    setIsSelected(false)
  }

  const reset_profile = () => {
    setIsSelected(false)
  }

  // Queries
  const { isPending, error, data, isFetching } = useQuery({
    queryKey: ['studentData'],
    queryFn: async () => {
      const response = await fetch(students_base_url)
      console.log(response)
      return await response.json()
    },
  })

  const handleSelectStudent = (studentId: number) => {
    setSelectedStudentId(studentId)
    setIsSelected(true)
    console.log(`Selected student with ID: ${studentId}`)
    // const found_student = findObjectById(data, studentId)
  }

  if (isPending) return 'Loading...'

  if (error) return 'An error has occurred: ' + error.message
  const selectedStudent = data.find(
    (student) => student.id === selectedStudentId,
  )

  return (
    <>
      <div className="min-h-screen flex flex-col font-sans items-center justify-items-center p-8 gap-8">
        <div>{isFetching ? 'Updating...' : ''}</div>
        <Typography variant="h5" gutterBottom>
          <IconButton onClick={reset_point}>
            <InterestsIcon color="primary" />
          </IconButton>
          Dashboard{' '}
          <IconButton onClick={reset_profile}>
            <NoAccountsIcon color="secondary" />
          </IconButton>
        </Typography>
        {data.length > 0 ? (
          <>
            <div className="flex flex-wrap pt-2 text-sm text-center">
              {data.map((student: Student) => (
                <StudentPoint
                  key={student.id}
                  student={student}
                  selectStudent={handleSelectStudent}
                />
              ))}
            </div>
            <Typography variant="h6" className="text-center" color="success">
              Class Participation Points
            </Typography>
            <ScoreChartTotalPoints data={data} />
            <Typography variant="h6" className="text-center" color="primary">
              Homework Points
            </Typography>
            <ChartHomeworkPoint data={data} />
            <ScoreChartHomeworkPoints data={data} />
            <ChartBoth data={data} />
          </>
        ) : (
          <p>Loading data...</p>
        )}

        {/* {isSelected ? (
          <div>
            <StudentProfile
              studentId={selectedStudentId}
              student={selectedStudent}
              // data = {data}
            />{' '}
          </div>
        ) : (
          <></>
        )} */}
      </div>
    </>
  )
}
