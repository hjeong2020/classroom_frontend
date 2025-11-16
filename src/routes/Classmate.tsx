import { useQuery } from '@tanstack/react-query'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { createFileRoute } from '@tanstack/react-router'
import StudentProfile from '@/components/StudentProfile'

export const Route = createFileRoute('/Classmate')({
  component: ClassMate,
})

export const students_base_url = 'http://127.0.0.1:8000/students/'

function ClassMate() {
  // Queries
  const { isPending, error, data, isFetching } = useQuery({
    queryKey: ['studentData'],
    queryFn: async () => {
      const response = await fetch(students_base_url)
      console.log(response)
      return await response.json()
    },
  })

  if (isPending) return 'Loading...'

  return (
    <>
      <div className="min-h-screen flex flex-col font-sans items-center justify-items-center p-4 gap-2">
        <div>{isFetching ? 'Updating...' : ''}</div>
        <Box sx={{ flexGrow: 1 }}>
          {data.length > 0 ? (
            <Grid container spacing={4}>
              {data.map((student) => (
                <Grid size={3}>
                  <StudentProfile
                    key={student.id}
                    student={student}
                    studentId={student.id}
                  />
                </Grid>
              ))}{' '}
            </Grid>
          ) : (
            <div>{isFetching ? 'Updating...' : ''}</div>
          )}
        </Box>
      </div>
    </>
  )
}
