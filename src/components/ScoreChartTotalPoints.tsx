import { RadarChart } from '@mui/x-charts/RadarChart';

export default function ScoreChartTotalPoints({data}) {
  const names =  data.map(student => student.name);
  const points = data.map(student => {
    // Ensure total_points is a number, otherwise convert it to 0 or filter it out
    const pointValue = typeof student.total_points === 'number' ? student.total_points : 0; // Or return null/undefined if you want to filter
    return pointValue;
  });
  // Find the maximum value in the array
const max = Math.max(...points); 

  // console.log(typeof names)
  // console.log(names)
  // console.log(points)


  return (
    <RadarChart
      height={400}
      width={400}
      series={[{ data: points }]}
      radar={{
        max: max,
        metrics: names,
      }}
    />
  );
}