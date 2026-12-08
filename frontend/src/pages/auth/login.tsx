// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Box, Checkbox, Divider, FormControlLabel, Stack, Typography } from '@mui/material';
// import { CalendarDays, ChartNoAxesCombined, Clock3, ScanFace, ShieldCheck, UsersRound } from 'lucide-react';
// import useAuth from 'hooks/useAuth';
// import AuthLogin from 'sections/auth/auth-forms/AuthLogin';

// const modules = [
//   { icon: Clock3, label: 'Time & attendance' },
//   { icon: CalendarDays, label: 'Shift planning' },
//   { icon: UsersRound, label: 'Team management' },
//   { icon: ChartNoAxesCombined, label: 'Workforce insights' }
// ];

// const Login = () => {
//   const { isLoggedIn } = useAuth();
//   const [rememberMe, setRememberMe] = React.useState(false);

//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setRememberMe(event.target.checked);
//   };

//   return (
//     <Box
//       sx={{
//         display: 'flex',
//         minHeight: '100vh',
//         bgcolor: '#f5f8f6',
//         color: '#152521',
//         fontFamily: '"Inter", "Roboto", sans-serif'
//       }}
//     >
//       <Box
//         component="aside"
//         sx={{
//           display: { xs: 'none', md: 'flex' },
//           position: 'relative',
//           flex: '0 0 48%',
//           minHeight: '100vh',
//           flexDirection: 'column',
//           justifyContent: 'space-between',
//           overflow: 'hidden',
//           p: { md: 5, lg: 7 },
//           color: '#f4fbf7',
//           background: 'linear-gradient(145deg, #102d26 0%, #17483b 56%, #1c6650 100%)'
//         }}
//       >
//         <Box
//           aria-hidden="true"
//           sx={{
//             position: 'absolute',
//             width: 540,
//             height: 540,
//             right: -210,
//             top: '18%',
//             border: '1px solid rgba(199, 240, 218, 0.12)',
//             borderRadius: '50%',
//             '&::before, &::after': {
//               content: '""',
//               position: 'absolute',
//               border: '1px solid rgba(199, 240, 218, 0.1)',
//               borderRadius: '50%'
//             },
//             '&::before': { inset: 42 },
//             '&::after': { inset: 86 }
//           }}
//         />

//         <Stack direction="row" alignItems="center" spacing={1.5} sx={{ position: 'relative', zIndex: 1 }}>
//           <Box
//             sx={{
//               display: 'grid',
//               width: 44,
//               height: 44,
//               placeItems: 'center',
//               borderRadius: '14px',
//               bgcolor: '#a8e7c2',
//               color: '#153c30'
//             }}
//           >
//             <ScanFace size={25} strokeWidth={2.2} />
//           </Box>
//           <Box>
//             <Typography sx={{ fontSize: 20, fontWeight: 750, letterSpacing: '-0.04em', lineHeight: 1.1 }}>
//               Presence
//             </Typography>
//             <Typography sx={{ mt: 0.4, fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', color: '#b8d7ca' }}>
//               ATTENDANCE SUITE
//             </Typography>
//           </Box>
//         </Stack>

//         <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 520, py: 5 }}>
//           <Typography
//             sx={{
//               mb: 2,
//               color: '#a8e7c2',
//               fontSize: 11,
//               fontWeight: 700,
//               letterSpacing: '0.19em'
//             }}
//           >
//             WORKFORCE OPERATIONS
//           </Typography>
//           <Typography
//             component="h1"
//             sx={{
//               maxWidth: 480,
//               mb: 2.5,
//               fontSize: { md: 42, lg: 54 },
//               fontWeight: 700,
//               letterSpacing: '-0.055em',
//               lineHeight: 1.08
//             }}
//           >
//             Every shift.
//             <br />
//             Everyone in sync.
//           </Typography>
//           <Typography sx={{ maxWidth: 420, color: '#c4d9d0', fontSize: 16, lineHeight: 1.75 }}>
//             One calm, clear place to manage attendance, schedules, and the people who make your work happen.
//           </Typography>

//           <Box
//             sx={{
//               display: 'grid',
//               gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
//               gap: 1.25,
//               mt: 5,
//               maxWidth: 440
//             }}
//           >
//             {modules.map(({ icon: Icon, label }) => (
//               <Stack
//                 key={label}
//                 direction="row"
//                 alignItems="center"
//                 spacing={1.25}
//                 sx={{
//                   minHeight: 58,
//                   px: 1.5,
//                   border: '1px solid rgba(223, 246, 233, 0.12)',
//                   borderRadius: '14px',
//                   bgcolor: 'rgba(255,255,255,0.045)'
//                 }}
//               >
//                 <Icon size={18} color="#a8e7c2" strokeWidth={1.8} />
//                 <Typography sx={{ color: '#e5f1eb', fontSize: 12, fontWeight: 500 }}>{label}</Typography>
//               </Stack>
//             ))}
//           </Box>
//         </Box>

//         <Typography sx={{ position: 'relative', zIndex: 1, color: '#9dbbb0', fontSize: 12 }}>
//           © {new Date().getFullYear()} Presence Attendance Suite
//         </Typography>
//       </Box>

//       <Box
//         component="main"
//         sx={{
//           display: 'flex',
//           flex: '1 1 52%',
//           alignItems: 'center',
//           justifyContent: 'center',
//           px: { xs: 2.5, sm: 5, lg: 8 },
//           py: { xs: 4, md: 6 }
//         }}
//       >
//         <Box sx={{ width: '100%', maxWidth: 470 }}>
//           <Stack
//             direction="row"
//             alignItems="center"
//             spacing={1.25}
//             sx={{ display: { xs: 'flex', md: 'none' }, mb: 4 }}
//           >
//             <Box
//               sx={{
//                 display: 'grid',
//                 width: 42,
//                 height: 42,
//                 placeItems: 'center',
//                 borderRadius: '13px',
//                 bgcolor: '#d9f4e4',
//                 color: '#1b5b43'
//               }}
//             >
//               <ScanFace size={24} />
//             </Box>
//             <Box>
//               <Typography sx={{ fontSize: 19, fontWeight: 750, letterSpacing: '-0.04em' }}>Presence</Typography>
//               <Typography sx={{ color: '#71827b', fontSize: 10, fontWeight: 600, letterSpacing: '0.13em' }}>
//                 ATTENDANCE SUITE
//               </Typography>
//             </Box>
//           </Stack>

//           <Box
//             sx={{
//               p: { xs: 2.75, sm: 4.5 },
//               border: '1px solid #e6ede8',
//               borderRadius: { xs: '22px', sm: '26px' },
//               bgcolor: '#fff',
//               boxShadow: '0 22px 65px rgba(27, 60, 44, 0.08)'
//             }}
//           >
//             <Typography
//               sx={{
//                 mb: 1,
//                 color: '#478768',
//                 fontSize: 11,
//                 fontWeight: 700,
//                 letterSpacing: '0.16em'
//               }}
//             >
//               YOUR WORKSPACE
//             </Typography>
//             <Typography component="h2" sx={{ color: '#172923', fontSize: 30, fontWeight: 700, letterSpacing: '-0.045em' }}>
//               Welcome back
//             </Typography>
//             <Typography sx={{ mt: 0.75, mb: 3.5, color: '#718078', fontSize: 14, lineHeight: 1.6 }}>
//               Sign in to continue to your team&apos;s workspace.
//             </Typography>

//             <Box
//               sx={{
//                 '& .MuiInputLabel-root': { color: '#41564c', fontSize: 13, fontWeight: 600 },
//                 '& .MuiOutlinedInput-root': {
//                   minHeight: 54,
//                   borderRadius: '13px',
//                   bgcolor: '#f8faf8',
//                   color: '#172923',
//                   transition: 'background-color .2s, box-shadow .2s',
//                   '& fieldset': { borderColor: '#e1e9e3' },
//                   '&:hover fieldset': { borderColor: '#9bb8a4' },
//                   '&.Mui-focused': {
//                     bgcolor: '#fff',
//                     boxShadow: '0 0 0 4px rgba(62, 137, 96, 0.1)'
//                   },
//                   '&.Mui-focused fieldset': { borderColor: '#438b61', borderWidth: 1.5 }
//                 },
//                 '& .MuiInputAdornment-root': { color: '#73867b' },
//                 '& input:-webkit-autofill': {
//                   WebkitBoxShadow: '0 0 0 100px #f8faf8 inset !important',
//                   WebkitTextFillColor: '#172923'
//                 },
//                 '& button[type="submit"]': {
//                   minHeight: 52,
//                   borderRadius: '13px',
//                   bgcolor: '#1c5b43',
//                   color: '#fff',
//                   fontSize: 15,
//                   fontWeight: 700,
//                   textTransform: 'none',
//                   boxShadow: '0 8px 18px rgba(28, 91, 67, 0.18)',
//                   '&:hover': { bgcolor: '#174a37', boxShadow: '0 10px 22px rgba(28, 91, 67, 0.24)' }
//                 }
//               }}
//             >
//               <AuthLogin />
//             </Box>

//             <FormControlLabel
//               sx={{ mt: 1.5, ml: -0.5 }}
//               control={
//                 <Checkbox
//                   checked={rememberMe}
//                   onChange={handleCheckboxChange}
//                   name="rememberMe"
//                   size="small"
//                   sx={{
//                     color: '#a9b8af',
//                     '&.Mui-checked': { color: '#347c55' }
//                   }}
//                 />
//               }
//               label={<Typography sx={{ color: '#617168', fontSize: 13 }}>Remember me</Typography>}
//             />

//             <Divider sx={{ my: 2.5, borderColor: '#edf1ee' }} />

//             <Stack direction="row" justifyContent="center" spacing={0.75}>
//               <Typography sx={{ color: '#718078', fontSize: 13 }}>Don&apos;t have an account?</Typography>
//               <Typography
//                 component={Link}
//                 to={isLoggedIn ? '/auth/register' : '/register'}
//                 sx={{
//                   color: '#286b4b',
//                   fontSize: 13,
//                   fontWeight: 700,
//                   textDecoration: 'none',
//                   '&:hover': { textDecoration: 'underline' }
//                 }}
//               >
//                 Sign up
//               </Typography>
//             </Stack>
//           </Box>

//           <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.75} sx={{ mt: 2.5 }}>
//             <ShieldCheck size={15} color="#718078" />
//             <Typography sx={{ color: '#718078', fontSize: 12 }}>Secure access for your team</Typography>
//           </Stack>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default Login;




import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Checkbox, Divider, FormControlLabel } from '@mui/material';
import { ScanFace, ShieldCheck } from 'lucide-react';
import useAuth from 'hooks/useAuth';
import AuthLogin from 'sections/auth/auth-forms/AuthLogin';

// Written out so custom theme breakpoints cannot change the layout.
const PHONE = '@media (max-width: 599.95px)';
const SHORT = '@media (max-height: 700px)';
const LOW_LANDSCAPE = '@media (min-width: 640px) and (max-height: 500px)';

// !important keeps global text colour rules from overriding these.
const ink = (color: string) => `${color} !important`;

const Login = () => {
  const { isLoggedIn } = useAuth();
  const [rememberMe, setRememberMe] = React.useState(false);

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRememberMe(event.target.checked);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        '@supports (height: 100dvh)': { height: '100dvh' },
        overflow: 'auto',
        p: '16px',
        [LOW_LANDSCAPE]: { p: '6px 16px' },
        background:
          'radial-gradient(circle at 8% 12%, #dbeafe 0, transparent 38%), radial-gradient(circle at 94% 20%, #ffedd5 0, transparent 34%), radial-gradient(circle at 70% 100%, #ede9fe 0, transparent 38%), #f8faff',
        '& *, & *::before, & *::after': { boxSizing: 'border-box' }
      }}
    >
      {/* Auto margins centre the card and still allow scrolling if the window is too small */}
      <Box component="main" sx={{ width: '100%', maxWidth: 430, m: 'auto', [LOW_LANDSCAPE]: { maxWidth: 720 } }}>
        <Box
          sx={{
            p: '36px',
            border: '1px solid #e4eaf5',
            borderRadius: '24px',
            bgcolor: '#ffffff',
            boxShadow: '0 20px 55px rgba(36, 62, 120, 0.10)',
            [PHONE]: { p: '22px', borderRadius: '20px' },
            [SHORT]: { p: '20px 28px' },
            '@media (max-width: 599.95px) and (max-height: 700px)': { p: '16px 20px' },
            [LOW_LANDSCAPE]: {
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)',
              alignItems: 'center',
              gap: '28px',
              p: '14px 28px'
            }
          }}
        >
          <Box sx={{ textAlign: 'center' }}>
            <Box
              sx={{
                display: 'grid',
                placeItems: 'center',
                width: 52,
                height: 52,
                mx: 'auto',
                borderRadius: '16px',
                bgcolor: '#2563eb',
                color: '#ffffff',
                [SHORT]: { width: 42, height: 42, borderRadius: '13px' }
              }}
            >
              <ScanFace size={27} aria-hidden />
            </Box>
            <Box
              component="h1"
              sx={{
                m: 0,
                mt: '14px',
                color: ink('#16233f'),
                fontFamily: 'inherit',
                fontSize: 26,
                fontWeight: 750,
                letterSpacing: '-0.03em',
                [SHORT]: { mt: '8px', fontSize: 22 }
              }}
            >
              Welcome back
            </Box>
            <Box component="p" sx={{ m: 0, mt: '4px', color: ink('#586783'), fontSize: 14 }}>
              Sign in to Presence Attendance Suite
            </Box>
          </Box>

          <Box>
            <Box
              sx={{
                mt: '26px',
                [SHORT]: { mt: '14px' },
                [LOW_LANDSCAPE]: { mt: 0 },
                '& .MuiInputLabel-root': { color: '#34425f', fontSize: 13, fontWeight: 600 },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  bgcolor: '#ffffff',
                  color: '#16233f',
                  transition: 'box-shadow .2s',
                  '& fieldset': { borderColor: '#d6deee' },
                  '&:hover fieldset': { borderColor: '#93afe8' },
                  '&.Mui-focused': { boxShadow: '0 0 0 4px rgba(37, 99, 235, 0.12)' },
                  '&.Mui-focused fieldset': { borderColor: '#2563eb', borderWidth: '1.5px' },
                  '&.Mui-error fieldset': { borderColor: '#d32f2f' }
                },
                '& .MuiInputAdornment-root': { color: '#6c7c9c' },
                '& input': { background: 'transparent' },
                '& input:-webkit-autofill': {
                  WebkitBoxShadow: '0 0 0 100px #ffffff inset !important',
                  WebkitTextFillColor: '#16233f'
                },
                // "background" (not bgcolor) is needed to replace the gradient inside AuthLogin
                '& button[type="submit"]': {
                  minHeight: 48,
                  borderRadius: '12px',
                  background: '#2563eb !important',
                  color: '#ffffff !important',
                  fontSize: 15,
                  fontWeight: 700,
                  textTransform: 'none',
                  boxShadow: '0 8px 18px rgba(37, 99, 235, 0.22) !important'
                },
                '& button[type="submit"]:hover': { background: '#1d4ed8 !important' },
                '& button[type="submit"]:disabled': { opacity: 0.65 }
              }}
            >
              <AuthLogin />
            </Box>

            <FormControlLabel
              sx={{ mt: '8px', ml: '-9px', [SHORT]: { mt: '2px' } }}
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={handleCheckboxChange}
                  name="rememberMe"
                  size="small"
                  sx={{ color: '#a8b5ce', '&.Mui-checked': { color: '#2563eb' } }}
                />
              }
              label={
                <Box component="span" sx={{ color: ink('#586783'), fontSize: 13 }}>
                  Remember me
                </Box>
              }
            />

            <Divider sx={{ my: '16px', borderColor: '#edf1f8', [SHORT]: { my: '8px' } }} />

            <Box sx={{ textAlign: 'center', color: ink('#586783'), fontSize: 13 }}>
              Don&apos;t have an account?{' '}
              <Box
                component={Link}
                to={isLoggedIn ? '/auth/register' : '/register'}
                sx={{ color: ink('#2563eb'), fontWeight: 700, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Sign up
              </Box>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '7px',
            mt: '16px',
            color: ink('#65738f'),
            fontSize: 12,
            [SHORT]: { display: 'none' }
          }}
        >
          <ShieldCheck size={15} aria-hidden />
          Secure access for your team
        </Box>
      </Box>
    </Box>
  );
};

export default Login;