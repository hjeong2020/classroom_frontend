import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import Grid from '@mui/material/Grid'
import { styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import { students_base_url } from './Dashboard'
import StudentHomework from '@/components/StudentHomework'

export const Route = createFileRoute('/Homework')({
  component: RouteComponent,
})

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'left',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}))

function RouteComponent() {
  // Queries
  const { isPending, error, data, isFetching } = useQuery({
    queryKey: ['studentData'],
    queryFn: async () => {
      const response = await fetch(students_base_url)
      console.log(response)
      console.log(error)
      return await response.json()
    },
  })

  if (isPending) return 'Loading...'

  return (
    <>
      <div className="p-2 mt-10" style={{ marginLeft: '20px' }}>
        <Box sx={{ flexGrow: 1 }}>
        {/* <div className="text-center"> */}
        {/* <Typography variant="h3" gutterBottom>
            <HomeWorkIcon fontSize="large" /> 숙 제{' '}
          </Typography> */}
        {/* </div>{' '} */}
        {data.length > 0 ? (
          <Grid container spacing={2}>
            {data.map((student) => (
              <Grid size={6}>
                <Item>
                  <StudentHomework key={student.id} student={student} />
                </Item>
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
