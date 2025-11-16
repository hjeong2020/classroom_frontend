// import { Outlet, createRootRoute } from '@tanstack/react-router'
// import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
// import { TanstackDevtools } from '@tanstack/react-devtools'

// import Header from '../components/Header'

// export const Route = createRootRoute({
//   component: () => (
//     <>
//       <Header />
//       <Outlet />
//       <TanstackDevtools
//         config={{
//           position: 'bottom-left',
//         }}
//         plugins={[
//           {
//             name: 'Tanstack Router',
//             render: <TanStackRouterDevtoolsPanel />,
//           },
//         ]}
//       />
//     </>
//   ),
// })

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { Outlet, createRootRoute } from '@tanstack/react-router'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import HomeIcon from '@mui/icons-material/Home'
import WhatshotIcon from '@mui/icons-material/Whatshot'
import GrainIcon from '@mui/icons-material/Grain'
import PeopleIcon from '@mui/icons-material/People';
// Create a client
const queryClient = new QueryClient()

export const Route = createRootRoute({
  component: () => (
    // Provide the client to your App
    <QueryClientProvider client={queryClient}>
      <div role="presentation">
        <Breadcrumbs aria-label="breadcrumb">
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center' }}
            color="inherit"
            href="/"
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Home
          </Link>
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center' }}
            color="inherit"
            href="/homework"
          >
            <WhatshotIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Homework
          </Link>
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center' }}
            color="inherit"
            href="/dashboard"
          >
            <Typography
              sx={{
                color: 'text.primary',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <GrainIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Dashboard
            </Typography>
          </Link>
          <Link
            underline="hover"
            sx={{ display: 'flex', alignItems: 'center' }}
            color="inherit"
            href="/classmate"
          >
            <Typography
              sx={{
                color: 'text.primary',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <PeopleIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Classmate
            </Typography>
          </Link>
        </Breadcrumbs>
        <hr />
        <Outlet />
      </div>
    </QueryClientProvider>
  ),
})
