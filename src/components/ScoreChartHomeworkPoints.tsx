import { useState } from 'react'
import Typography from '@mui/material/Typography'
import type { Student } from '@/types/Student'

interface ScoreChartHomeworkPointsProps {
  student: Student;
}


const ScoreChartHomeworkPoints: React.FC<ScoreChartHomeworkPointsProps> = ({ student }) => {
  const [currentStudent, setCurrentStudent] = useState(student)
  
  return (
    <div className="items-center justify-items-center" >
        <div className="*:rounded-full *:border*:px-2 *:py-0.5 ">
          <Typography variant="h6">
            
          </Typography>
        </div>
      
    </div>
  )
}
export default ScoreChartHomeworkPoints