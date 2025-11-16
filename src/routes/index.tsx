import Typography from '@mui/material/Typography'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className="text-center">
      <header className="min-h-screen flex flex-col items-center justify-center text-black text-[calc(10px+2vmin)]">
        <img
          src={'logo.jpg'}
          className="h-[40vmin] pointer-events-none"
          alt="logo"
        />
        <br />
        <Typography variant="h3" gutterBottom>
          ❤️ 달라스 한국학교 한국어2반 ❤️
        </Typography>

        <Typography variant="h6" gutterBottom>
          ✨✨✨✨ 오늘도 신나게 한국어와 한국 문화를 배워볼까요? ✨✨✨✨
        </Typography>
      </header>
    </div>
  )
}
