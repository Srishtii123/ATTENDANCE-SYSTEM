// import React from 'react'; 

// import { Link } from 'react-router-dom';
// import { Grid, Stack, Typography, Checkbox, FormControlLabel, Divider, Box } from '@mui/material';
// import useAuth from 'hooks/useAuth';
// import AuthWrapper from 'sections/auth/AuthWrapper';
// import AuthLogin from 'sections/auth/auth-forms/AuthLogin';
// import Logo from 'components/logo'; 

// const Login = () => {
//   const { isLoggedIn } = useAuth();
//   const [rememberMe, setRememberMe] = React.useState(false);

//   const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setRememberMe(event.target.checked);
//   };

//   return (
//     <AuthWrapper>
//       <Grid container spacing={1.5}>
//         {/* Logo and Title Section */}
//         <Grid item xs={12}>
//           <Stack
//             direction="column"
//             justifyContent="center"
//             alignItems="center"
//             spacing={1}
//             sx={{ mb: 0.5 }}
//           >
//             <Logo sx={{ mr: 1 }} />
//             <Stack direction="column" alignItems="center" spacing={0.2}>
//               <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
//                 Welcome Back
//               </Typography>
//               <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
//                 Sign in to your account to continue
//               </Typography>
//             </Stack>
//           </Stack>
//         </Grid>

//         {/* Login Form */}
//         <Grid item xs={12}>
//           <AuthLogin />
//         </Grid>

//         {/* Remember Me Checkbox */}
//         <Grid item xs={12} sx={{ mt: -1 }}>
//           <FormControlLabel
//             control={
//               <Checkbox 
//                 checked={rememberMe} 
//                 onChange={handleCheckboxChange} 
//                 name="rememberMe" 
//                 color="primary"
//                 size="small"
//               />
//             }
//             label={
//               <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//                 Remember me
//               </Typography>
//             }
//           />
//         </Grid>

//         {/* Divider */}
//         <Grid item xs={12} sx={{ mt: 0 }}>
//           <Divider />
//         </Grid>

//         {/* Sign Up Link */}
//         <Grid item xs={12} sx={{ mt: 0 }}>
//           <Stack direction="row" justifyContent="center" alignItems="center" spacing={1}>
//             <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//               Don&apos;t have an account?
//             </Typography>
//             <Typography
//               component={Link}
//               to={isLoggedIn ? '/auth/register' : '/register'}
//               variant="caption"
//               sx={{ 
//                 textDecoration: 'none',
//                 color: 'primary.main',
//                 fontWeight: 600,
//                 '&:hover': {
//                   textDecoration: 'underline'
//                 }
//               }}
//             >
//               Sign up
//             </Typography>
//           </Stack>
//         </Grid>

//         {/* Footer with Logo - Separate Row */}
//         <Grid item xs={12}>
//           <Box
//             sx={{
//               display: 'flex',
//               justifyContent: 'flex-end',
//               alignItems: 'center',
//               mt: 2,
//               pt: 1
//             }}
//           >
//             <img 
//               src="/logo.png" 
//               alt="Bayanat" 
//               style={{ width: 68, height: 68, objectFit: 'contain' }}
//             />
//           </Box>
//         </Grid>
//       </Grid>
//     </AuthWrapper>
//   );
// };

// export default Login;



import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Checkbox, Divider, FormControlLabel, Stack, Typography } from '@mui/material';
import useAuth from 'hooks/useAuth';
import AuthLogin from 'sections/auth/auth-forms/AuthLogin';

// decorative wireframe cube (pure SVG, no assets)
const Cube = ({ size, top, left, color, delay, duration }: any) => (
  <Box
    component="svg"
    viewBox="0 0 100 110"
    sx={{
      position: 'absolute',
      top,
      left,
      width: size,
      height: size * 1.1,
      opacity: 0.55,
      animation: `floatY ${duration}s ease-in-out ${delay}s infinite`,
      '@keyframes floatY': {
        '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
        '50%': { transform: 'translateY(-22px) rotate(4deg)' }
      }
    }}
  >
    <g fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round">
      <polygon points="50,5 95,30 95,80 50,105 5,80 5,30" />
      <polyline points="5,30 50,55 95,30" />
      <line x1="50" y1="55" x2="50" y2="105" />
    </g>
  </Box>
);

const cubes = [
  { size: 120, top: '8%', left: '10%', color: '#22d3ee', delay: 0, duration: 9 },
  { size: 70, top: '22%', left: '68%', color: '#a78bfa', delay: 1.5, duration: 7 },
  { size: 160, top: '55%', left: '58%', color: '#2dd4bf', delay: 0.5, duration: 11 },
  { size: 90, top: '68%', left: '12%', color: '#818cf8', delay: 2, duration: 8 },
  { size: 50, top: '40%', left: '38%', color: '#f472b6', delay: 1, duration: 6 },
  { size: 60, top: '6%', left: '52%', color: '#38bdf8', delay: 3, duration: 10 }
];

const Login = () => {
  const { isLoggedIn } = useAuth();
  const [rememberMe, setRememberMe] = React.useState(false);

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRememberMe(event.target.checked);
  };

  return (
    <Box sx={{ display: 'flex', height: '100dvh', overflow: { xs: 'auto', md: 'hidden' }, bgcolor: '#fff' }}>
      {/* ---------- Brand panel ---------- */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flex: '1 1 55%',
          position: 'relative',
          overflow: 'hidden',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          color: '#fff',
          background:
            'radial-gradient(900px 500px at 15% 10%, rgba(34,211,238,0.28), transparent 60%),' +
            'radial-gradient(700px 500px at 90% 90%, rgba(139,92,246,0.30), transparent 60%),' +
            'linear-gradient(135deg, #070f2e 0%, #0b2a6f 55%, #0a4a8f 100%)'
        }}
      >
        {cubes.map((c, i) => (
          <Cube key={i} {...c} />
        ))}

        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ bgcolor: '#fff', borderRadius: 2, p: 0.75, display: 'flex', boxShadow: '0 8px 24px rgba(0,0,0,0.25)' }}>
            <img src="/logo.png" alt="Bayanat" style={{ width: 36, height: 36, objectFit: 'contain' }} />
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: 18, letterSpacing: 0.3 }}>Bayanat Technology</Typography>
        </Stack>

        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 520 }}>
          <Typography sx={{ fontSize: 40, lineHeight: 1.15, fontWeight: 800, mb: 2 }}>
            One platform for
            <br />
            your entire operation.
          </Typography>
          <Typography sx={{ fontSize: 16, color: 'rgba(255,255,255,0.72)', lineHeight: 1.6 }}>
            Secure, unified access to every module — fast, reliable and built for your team.
          </Typography>
        </Box>

        <Typography sx={{ position: 'relative', zIndex: 1, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          © {new Date().getFullYear()} Bayanat Technology. All rights reserved.
        </Typography>
      </Box>

      {/* ---------- Form panel ---------- */}
      <Box
        sx={{
          flex: { xs: '1 1 100%', md: '1 1 45%' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflowY: 'auto',
          px: { xs: 3, sm: 6 },
          py: 4,
          bgcolor: '#fff'
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 400 }}>
          <Box sx={{ display: { xs: 'flex', md: 'none' }, mb: 3 }}>
            <img src="/logo.png" alt="Bayanat" style={{ width: 52, height: 52, objectFit: 'contain' }} />
          </Box>

          <Typography sx={{ fontSize: 28, fontWeight: 800, color: '#0f172a', mb: 0.5 }}>Welcome back</Typography>
          <Typography sx={{ fontSize: 14, color: '#64748b', mb: 3.5 }}>Sign in to your account to continue</Typography>

          {/* AuthLogin untouched — styled from outside */}
          <Box
            sx={{
              '& label, & .MuiInputLabel-root, & .MuiTypography-root.MuiInputLabel-root': {
                fontSize: 13,
                fontWeight: 600,
                color: '#334155'
              },
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                backgroundColor: '#f8fafc',
                transition: 'all .2s',
                '& fieldset': { borderColor: '#e2e8f0' },
                '&:hover fieldset': { borderColor: '#94a3b8' },
                '&.Mui-focused': { backgroundColor: '#fff', boxShadow: '0 0 0 4px rgba(11,95,216,0.12)' },
                '&.Mui-focused fieldset': { borderColor: '#0b5fd8', borderWidth: 1.5 }
              },
              '& input:-webkit-autofill': {
                WebkitBoxShadow: '0 0 0 100px #f8fafc inset !important',
                WebkitTextFillColor: '#0f172a'
              },
              '& button[type="submit"]': {
                height: 48,
                borderRadius: '12px',
                textTransform: 'none',
                fontSize: 15,
                fontWeight: 700,
                color: '#fff',
                background: 'linear-gradient(90deg, #0b2a9f 0%, #0b6fd8 55%, #06b6d4 100%)',
                boxShadow: '0 10px 24px rgba(11,95,216,0.30)',
                transition: 'transform .15s, box-shadow .15s',
                '&:hover': { transform: 'translateY(-1px)', boxShadow: '0 14px 28px rgba(11,95,216,0.38)' }
              }
            }}
          >
            <AuthLogin />
          </Box>

          <FormControlLabel
            sx={{ mt: 1.5, ml: -0.5 }}
            control={
              <Checkbox checked={rememberMe} onChange={handleCheckboxChange} name="rememberMe" color="primary" size="small" />
            }
            label={<Typography sx={{ fontSize: 13, color: '#475569' }}>Remember me</Typography>}
          />

          <Divider sx={{ my: 2.5, borderColor: '#e2e8f0' }} />

          <Stack direction="row" justifyContent="center" spacing={0.75}>
            <Typography sx={{ fontSize: 13, color: '#64748b' }}>Don&apos;t have an account?</Typography>
            <Typography
              component={Link}
              to={isLoggedIn ? '/auth/register' : '/register'}
              sx={{
                fontSize: 13,
                fontWeight: 700,
                color: '#0b5fd8',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              Sign up
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;