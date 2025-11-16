import Box from '@mui/material/Box'
import Slider from '@mui/material/Slider'


export default function Points({data}) {
    return (
        <>
        <Box sx={{ width: 800 }}>
            <ul>
                
          {data.map((student) => (
            <div className="gap-2 pt-4 text-sm text-center ">
            <li key={student.id}>{student.name} <Slider
                    aria-label="Total Points"
                    defaultValue={student.total_points}
                    getAriaValueText={student.total_points}
                    valueLabelDisplay="auto"
                    shiftStep={10}
                    step={10}
                    marks
                    min={0}
                    max={110}
                  />
            </li></div>
          ))}

        </ul>
           <div className="flex flex-wrap gap-2 pt-4 text-sm text-center ">
              {data.map((student) => (
                <ul>
                <li
                  className="items-center justify-items-center"
                  key={student.id}
                >
                  <strong> {student.name} </strong>
                  <Slider
                    aria-label="Total Points"
                    defaultValue={student.total_points}
                    getAriaValueText={student.total_points}
                    valueLabelDisplay="auto"
                    shiftStep={10}
                    step={10}
                    marks
                    min={0}
                    max={110}
                  />
                </li><br /></ul>
              ))}
            </div>
        </Box></>
    )
}