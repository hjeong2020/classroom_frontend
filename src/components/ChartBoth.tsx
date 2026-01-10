import { BarChart } from '@mui/x-charts/BarChart'
import Box from '@mui/material/Box'
import { LineChart, lineElementClasses } from '@mui/x-charts'

const chartSetting = {
  //   xAxis: [
  //     {
  //       label: 'rainfall (mm)',
  //     },
  //   ],
  height: 600,
  //   width: 800,
  margin: { left: 0 },
}

export default function ChartBoth({ data }) {
  const margin = { right: 24 }
  const names = data.map((student) => student.name)
  const participation = data.map((student) => {
    const pointValue =
      typeof student.total_points === 'number' ? student.total_points : 0 // Or return null/undefined if you want to filter
    return pointValue
  })
  const homework = data.map((student) => {
    const pointValue =
      typeof student.homework_points === 'number' ? student.homework_points : 0 // Or return null/undefined if you want to filter
    return pointValue
  })
//   console.log()

  return (
    <Box sx={{ width: '100%', height: 300 }}>
      <LineChart
        series={[
          {
            data: homework,
            label: 'Homework',
            area: true,
            stack: 'total',
            showMark: false,
          },
          {
            data: participation,
            label: 'Participation',
            area: true,
            stack: 'total',
            showMark: false,
          },
          
        ]}
        xAxis={[{ scaleType: 'point', data: names }]}
        yAxis={[{ width: 50 }]}
        sx={{
          [`& .${lineElementClasses.root}`]: {
            display: 'none',
          },
        }}
        margin={margin}
      />
    </Box>
  )
}
