import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import CardActionArea from '@mui/material/CardActionArea'
import { findObjectById, images } from '@/types/Model'

const StudentProfile = ({ student, studentId }) => {
  const found_student_img = findObjectById(images, studentId)
  //   const selectedStudent = data.find((student) => student.id === studentId);
  const selectedStudent = student
  return (
    <>
      <Card>
        <CardActionArea>
          <CardMedia
            component="img"
            sx={{ height: 300 }}
            image={found_student_img.profile_img}
            alt="green iguana"
          />
          <CardContent>
            <Typography
              color="secondary"
              variant="h5"
              component="div"
              align="center"
              gutterBottom
            >
              {selectedStudent.name}
            </Typography>
            <Typography color="success" variant="h6" gutterBottom>
              숙제 점수 : {selectedStudent.homework_point}
            </Typography>
            <Typography color="success" variant="h6" gutterBottom>
              수업 활동 점수 : {selectedStudent.total_points}
            </Typography>
            <Typography variant="body2" gutterBottom>
              영어 이름 : {selectedStudent.english_name}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
      {/* <div className="items-center justify-items-center">
      <img
        className="h-50 w-50 rounded-full align-middle"
        style={{ backgroundColor: 'lightblue' }}
        src={found_student_img.profile_img}
        alt=""
      />
      <br />
      <Typography color="secondary" variant="h5" gutterBottom>
        이름 : {selectedStudent.name}
      </Typography>
      <Typography color="success" variant="h6" gutterBottom>
        숙제 점수 : {selectedStudent.homework_point}
      </Typography>
      <Typography color="success" variant="h6" gutterBottom>
        수업 활동 점수 : {selectedStudent.total_points}
      </Typography>
      <Typography variant="h6" gutterBottom>
        영어 이름 : {selectedStudent.english_name}
      </Typography>
    </div> */}
    </>
  )
}

export default StudentProfile
