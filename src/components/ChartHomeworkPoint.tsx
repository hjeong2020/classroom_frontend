import Box from '@mui/material/Box'
import { ChartContainer, ChartsReferenceLine, ChartsXAxis, ChartsYAxis, LineChart, lineElementClasses, LinePlot, MarkPlot } from '@mui/x-charts'
import { RadarChart } from '@mui/x-charts/RadarChart'

export default function ChartHomeworkPoint({ data }) {
  const margin = { right: 24 }
  const names = data.map((student) => student.name)
  const points = data.map((student) => {
    const pointValue =
      typeof student.homework_points === 'number' ? student.homework_points : 0 // Or return null/undefined if you want to filter
    return pointValue
  })
  // Find the maximum value in the array
  const max = Math.max(...points)
  const topStudent = data.find(
    (student) => student.homework_points === max,
  )

  return (
    // <Box sx={{ width: '100%', height: 300 }}>
    //   <LineChart
    //     series={[
    //       { data: points, label: 'Homework', area: true, showMark: false },
    //     ]}
    //     xAxis={[{ scaleType: 'point', data: names }]}
    //     sx={{
    //       [`& .${lineElementClasses.root}`]: {
    //         display: 'none',
    //       },
    //     }}
    //     margin={margin}
    //   />
    //   <span>{topStudent.name}</span>
    // </Box>
     <Box sx={{ width: '100%', height: 300 }}>
      <ChartContainer
        series={[
          { data: points, label: 'pv', type: 'line' },
        ]}
        xAxis={[{ scaleType: 'point', data: names }]}
        yAxis={[{ width: 50 }]}
        margin={margin}
      >
        <LinePlot />
        <MarkPlot />
        <ChartsReferenceLine
          x={topStudent.name}
          label=""
          lineStyle={{ stroke: 'red' }}
        />
        <ChartsReferenceLine y={max} label="최고점수" lineStyle={{ stroke: 'red' }} />
        <ChartsXAxis />
        <ChartsYAxis />
      </ChartContainer>
    </Box>
  )
}
