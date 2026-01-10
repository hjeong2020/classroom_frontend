import * as React from 'react'
import { BarChart } from '@mui/x-charts/BarChart'
import Box from '@mui/material/Box'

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

// function valueFormatter(value: number | null) {
//   return `${value}mm`
// }

export default function ScoreBarChart({ data }) {
  const names = data.map((student) => student.name)
  const points = data.map((student) => {
    // Ensure total_points is a number, otherwise convert it to 0 or filter it out
    const pointValue =
      typeof student.total_points === 'number' ? student.total_points : 0 // Or return null/undefined if you want to filter
    return pointValue
  })
  // console.log(data)
  return (
    <Box width="90%">
      <BarChart
        dataset={data}
        xAxis={[{ scaleType: 'band', dataKey: 'name' }]}
        // series={[
        //   { dataKey: 'total_points', label: 'Total Points', valueFormatter }
        // ]}
        series={[
          { dataKey: 'homework_points', label: 'Homework Points', stack: "points"},
          { dataKey: 'total_points', label: 'Total Participation Points' , stack: "points"},
        ]}
        //   layout="horizontal"
        {...chartSetting}
      />
    </Box>
  )
}
