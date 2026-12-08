// // import { Box, Button, Card, CardActionArea, Chip, Container, Stack, Typography } from '@mui/material';
// // import {
// //   ArrowUpRight,
// //   CalendarDays,
// //   ChartNoAxesCombined,
// //   Clock3,
// //   ScanFace,
// //   ShieldCheck,
// //   UsersRound,
// //   type LucideIcon
// // } from 'lucide-react';
// // import { Link } from 'react-router-dom';
// // import useAuth from 'hooks/useAuth';

// // type LandingModule = {
// //   icon: LucideIcon;
// //   title: string;
// //   description: string;
// //   to?: string;
// //   comingSoon?: boolean;
// // };

// // const modules: LandingModule[] = [
// //   {
// //     icon: Clock3,
// //     title: 'Time & attendance',
// //     description: 'Record attendance and review daily activity.',
// //     to: '/attendance/dashboard'
// //   },
// //   {
// //     icon: CalendarDays,
// //     title: 'Shift planning',
// //     description: 'Plan and coordinate your team’s shifts.',
// //     comingSoon: true
// //   },
// //   {
// //     icon: UsersRound,
// //     title: 'Team management',
// //     description: 'Find employee profiles and team details.',
// //     to: '/attendance/employees'
// //   },
// //   {
// //     icon: CalendarDays,
// //     title: 'Attendance requests',
// //     description: 'Submit and follow up on attendance requests.',
// //     to: '/attendance/request'
// //   },
// //   {
// //     icon: ChartNoAxesCombined,
// //     title: 'Workforce insights',
// //     description: 'Explore attendance reports and trends.',
// //     to: '/attendance/report'
// //   }
// // ];

// // const LandingPage = () => {
// //   const { isLoggedIn } = useAuth();

// //   return (
// //     <Box sx={{ minHeight: '100vh', bgcolor: '#f5f8f6', color: '#172923' }}>
// //       <Box component="header" sx={{ borderBottom: '1px solid #e5ece7', bgcolor: 'rgba(255,255,255,0.82)' }}>
// //         <Container maxWidth="lg">
// //           <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ minHeight: 76 }}>
// //             <Stack direction="row" alignItems="center" spacing={1.25}>
// //               <Box
// //                 sx={{
// //                   display: 'grid',
// //                   width: 40,
// //                   height: 40,
// //                   placeItems: 'center',
// //                   borderRadius: '13px',
// //                   bgcolor: '#d9f4e4',
// //                   color: '#1b5b43'
// //                 }}
// //               >
// //                 <ScanFace size={23} />
// //               </Box>
// //               <Box>
// //                 <Typography sx={{ fontSize: 18, fontWeight: 750, letterSpacing: '-0.04em', lineHeight: 1.1 }}>
// //                   Presence
// //                 </Typography>
// //                 <Typography sx={{ mt: 0.3, color: '#718078', fontSize: 9, fontWeight: 700, letterSpacing: '0.14em' }}>
// //                   ATTENDANCE SUITE
// //                 </Typography>
// //               </Box>
// //             </Stack>

// //             <Button
// //               component={Link}
// //               to={isLoggedIn ? '/attendance/dashboard' : '/login'}
// //               variant="contained"
// //               endIcon={<ArrowUpRight size={16} />}
// //               sx={{
// //                 minHeight: 42,
// //                 px: 2,
// //                 borderRadius: '12px',
// //                 bgcolor: '#1c5b43',
// //                 fontSize: 13,
// //                 fontWeight: 700,
// //                 textTransform: 'none',
// //                 boxShadow: 'none',
// //                 '&:hover': { bgcolor: '#174a37', boxShadow: 'none' }
// //               }}
// //             >
// //               {isLoggedIn ? 'Open workspace' : 'Sign in'}
// //             </Button>
// //           </Stack>
// //         </Container>
// //       </Box>

// //       <Container component="main" maxWidth="lg" sx={{ pt: { xs: 6, md: 9 }, pb: 5 }}>
// //         <Box sx={{ maxWidth: 760, mb: { xs: 5, md: 7 } }}>
// //           <Chip
// //             label="PRESENCE WORKSPACE"
// //             size="small"
// //             sx={{
// //               mb: 2.5,
// //               height: 28,
// //               bgcolor: '#e4f3e9',
// //               color: '#286b4b',
// //               fontSize: 10,
// //               fontWeight: 800,
// //               letterSpacing: '0.12em'
// //             }}
// //           />
// //           <Typography
// //             component="h1"
// //             sx={{
// //               maxWidth: 720,
// //               color: '#172923',
// //               fontSize: { xs: 40, sm: 50, md: 62 },
// //               fontWeight: 700,
// //               letterSpacing: '-0.06em',
// //               lineHeight: 1.04
// //             }}
// //           >
// //             A better workday starts here.
// //           </Typography>
// //           <Typography sx={{ maxWidth: 610, mt: 2.5, color: '#687a70', fontSize: { xs: 15, md: 17 }, lineHeight: 1.75 }}>
// //             Choose a workspace to manage attendance, support your team, and stay on top of the day.
// //           </Typography>
// //         </Box>

// //         <Stack
// //           direction={{ xs: 'column', sm: 'row' }}
// //           alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
// //           justifyContent="space-between"
// //           spacing={1.5}
// //           sx={{ mb: 2.5 }}
// //         >
// //           <Box>
// //             <Typography component="h2" sx={{ color: '#1a3027', fontSize: 21, fontWeight: 700, letterSpacing: '-0.03em' }}>
// //               Choose a workspace
// //             </Typography>
// //             <Typography sx={{ mt: 0.5, color: '#75847c', fontSize: 13 }}>
// //               Select a service to continue. You may be asked to sign in.
// //             </Typography>
// //           </Box>
// //         </Stack>

// //         <Box
// //           sx={{
// //             display: 'grid',
// //             gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' },
// //             gap: 2
// //           }}
// //         >
// //           {modules.map((module) => {
// //             const Icon = module.icon;
// //             const content = (
// //               <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ p: 2.5 }}>
// //                 <Box
// //                   sx={{
// //                     display: 'grid',
// //                     width: 46,
// //                     height: 46,
// //                     flexShrink: 0,
// //                     placeItems: 'center',
// //                     borderRadius: '14px',
// //                     bgcolor: module.comingSoon ? '#f0f2f1' : '#e5f4ea',
// //                     color: module.comingSoon ? '#88958e' : '#327451'
// //                   }}
// //                 >
// //                   <Icon size={21} strokeWidth={1.9} />
// //                 </Box>
// //                 <Box sx={{ minWidth: 0, flex: 1 }}>
// //                   <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
// //                     <Typography sx={{ color: '#20382c', fontSize: 15, fontWeight: 700 }}>
// //                       {module.title}
// //                     </Typography>
// //                     {module.comingSoon ? (
// //                       <Chip
// //                         label="Coming soon"
// //                         size="small"
// //                         sx={{ height: 22, bgcolor: '#f0f2f1', color: '#6f7d75', fontSize: 10, fontWeight: 600 }}
// //                       />
// //                     ) : (
// //                       <ArrowUpRight size={16} color="#6e907c" />
// //                     )}
// //                   </Stack>
// //                   <Typography sx={{ mt: 0.75, color: '#77877e', fontSize: 12, lineHeight: 1.55 }}>
// //                     {module.description}
// //                   </Typography>
// //                 </Box>
// //               </Stack>
// //             );

// //             return (
// //               <Card
// //                 key={module.title}
// //                 variant="outlined"
// //                 sx={{
// //                   minHeight: 116,
// //                   borderColor: '#e4ebe6',
// //                   borderRadius: '18px',
// //                   bgcolor: module.comingSoon ? '#fafbfa' : '#fff',
// //                   boxShadow: '0 6px 20px rgba(28, 62, 44, 0.025)',
// //                   transition: 'border-color .2s, box-shadow .2s, transform .2s',
// //                   '&:hover': module.comingSoon
// //                     ? {}
// //                     : {
// //                         transform: 'translateY(-2px)',
// //                         borderColor: '#b8d7c2',
// //                         boxShadow: '0 12px 28px rgba(28, 62, 44, 0.08)'
// //                       }
// //                 }}
// //               >
// //                 {module.to ? (
// //                   <CardActionArea
// //                     component={Link}
// //                     to={module.to}
// //                     sx={{ height: '100%', borderRadius: '18px', '&:focus-visible': { outline: '3px solid #438b61' } }}
// //                   >
// //                     {content}
// //                   </CardActionArea>
// //                 ) : (
// //                   <Box aria-disabled="true" sx={{ height: '100%', cursor: 'not-allowed', opacity: 0.82 }}>
// //                     {content}
// //                   </Box>
// //                 )}
// //               </Card>
// //             );
// //           })}
// //         </Box>

// //         <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 4, color: '#7a8981' }}>
// //           <ShieldCheck size={16} />
// //           <Typography sx={{ fontSize: 12 }}>Employee workspaces are protected. Sign-in is required to continue.</Typography>
// //         </Stack>
// //       </Container>
// //     </Box>
// //   );
// // };

// // export default LandingPage;



// import { useEffect, useState } from 'react';
// import { Box, ButtonBase } from '@mui/material';
// import {
//   ArrowUpRight,
//   CalendarDays,
//   ChartNoAxesCombined,
//   ClipboardList,
//   Clock3,
//   ScanFace,
//   ShieldCheck,
//   UsersRound,
//   type LucideIcon
// } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import useAuth from 'hooks/useAuth';

// type LandingModule = {
//   icon: LucideIcon;
//   title: string;
//   description: string;
//   to?: string; // no route = shown as "Coming soon"
//   featured?: boolean;
// };

// const modules: LandingModule[] = [
//   {
//     icon: Clock3,
//     title: 'Time & attendance',
//     description: 'Record attendance and review daily activity.',
//     to: '/attendance/dashboard',
//     featured: true
//   },
//   {
//     icon: ClipboardList,
//     title: 'Attendance requests',
//     description: 'Submit and follow up on attendance requests.',
//     to: '/attendance/request'
//   },
//   {
//     icon: UsersRound,
//     title: 'Team management',
//     description: 'Find employee profiles and team details.',
//     to: '/attendance/employees'
//   },
//   {
//     icon: ChartNoAxesCombined,
//     title: 'Workforce insights',
//     description: 'Explore attendance reports and trends.',
//     to: '/attendance/report'
//   },
//   {
//     icon: CalendarDays,
//     title: 'Shift planning',
//     description: 'Plan and coordinate your team’s shifts.'
//   }
// ];

// // Media queries are written out so custom theme breakpoints cannot change the layout.
// const SPLIT = '@media (min-width: 960px) and (orientation: landscape), (orientation: landscape) and (max-height: 500px)';
// const PHONE = '@media (max-width: 599.95px)';
// const COMPACT = '@media (max-width: 599.95px), (max-height: 700px)';
// const SHORT = '@media (max-height: 700px)';
// const TINY = '@media (max-height: 620px)';

// // !important keeps global text colour rules from overriding these (dark text on the dark panel).
// const ink = (color: string) => `${color} !important`;

// const LiveClock = () => {
//   const [now, setNow] = useState(() => new Date());

//   useEffect(() => {
//     const timer = window.setInterval(() => setNow(new Date()), 1000);
//     return () => window.clearInterval(timer);
//   }, []);

//   const hour = now.getHours();
//   const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
//   const corner = { content: '""', position: 'absolute', width: 18, height: 18, borderColor: '#8fe0b4', borderStyle: 'solid' };

//   return (
//     <Box
//       sx={{
//         position: 'relative',
//         alignSelf: 'flex-start',
//         p: '16px 24px',
//         '&::before': { ...corner, top: 0, left: 0, borderWidth: '2px 0 0 2px', borderTopLeftRadius: '10px' },
//         '&::after': { ...corner, bottom: 0, right: 0, borderWidth: '0 2px 2px 0', borderBottomRightRadius: '10px' },
//         [PHONE]: { p: '8px 14px' },
//         [SHORT]: { p: '8px 14px' },
//         [TINY]: { display: 'none' }
//       }}
//     >
//       <Box sx={{ color: ink('#a9c9b9'), fontSize: 12, fontWeight: 600 }}>{greeting}</Box>
//       <Box
//         component="time"
//         dateTime={now.toISOString()}
//         sx={{
//           display: 'block',
//           color: ink('#ffffff'),
//           fontSize: 'clamp(24px, 6vh, 52px)',
//           fontWeight: 700,
//           fontVariantNumeric: 'tabular-nums',
//           whiteSpace: 'nowrap',
//           letterSpacing: '-0.03em',
//           lineHeight: 1.15
//         }}
//       >
//         {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//       </Box>
//       <Box sx={{ color: ink('#a9c9b9'), fontSize: 12 }}>
//         {now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
//       </Box>
//     </Box>
//   );
// };

// const WorkspaceTile = ({ module }: { module: LandingModule }) => {
//   const { icon: Icon, title, description, to, featured } = module;

//   const content = (
//     <>
//       <Box
//         sx={{
//           display: 'grid',
//           placeItems: 'center',
//           flexShrink: 0,
//           width: 44,
//           height: 44,
//           borderRadius: '13px',
//           bgcolor: featured ? 'rgba(143,224,180,0.18)' : to ? '#e3f3e9' : '#eceeed',
//           color: featured ? '#b9f0d2' : to ? '#276a49' : '#6f7d75',
//           [COMPACT]: { width: 36, height: 36, borderRadius: '11px' }
//         }}
//       >
//         <Icon size={20} strokeWidth={1.9} aria-hidden />
//       </Box>

//       <Box sx={{ display: 'block', minWidth: 0, flex: 1, [COMPACT]: { order: 0 } }}>
//         <Box
//           component="span"
//           sx={{
//             display: 'block',
//             color: ink(featured ? '#ffffff' : to ? '#172923' : '#4f5e56'),
//             fontSize: featured ? 'clamp(16px, 2.8vh, 22px)' : 'clamp(14px, 2.1vh, 17px)',
//             fontWeight: 700,
//             letterSpacing: '-0.02em',
//             lineHeight: 1.3
//           }}
//         >
//           {title}
//         </Box>
//         <Box
//           component="span"
//           sx={{
//             display: 'block',
//             mt: '4px',
//             color: ink(featured ? '#c4ddd0' : '#5f7067'),
//             fontSize: 13,
//             lineHeight: 1.45,
//             [PHONE]: { fontSize: 12, mt: '1px' },
//             '@media (max-width: 599.95px) and (max-height: 620px), (max-height: 500px)': { display: 'none' }
//           }}
//         >
//           {description}
//         </Box>
//       </Box>

//       {/* Top-right corner on large screens, end of the row on compact ones */}
//       <Box
//         component="span"
//         sx={{
//           position: 'absolute',
//           top: 18,
//           right: 18,
//           display: 'flex',
//           color: featured ? '#b9f0d2' : '#4f8368',
//           [COMPACT]: { position: 'static', flexShrink: 0 }
//         }}
//       >
//         {to ? (
//           <ArrowUpRight className="tile-arrow" size={18} aria-hidden />
//         ) : (
//           <Box
//             component="span"
//             sx={{
//               p: '4px 9px',
//               borderRadius: '999px',
//               bgcolor: '#eceeed',
//               color: ink('#56645d'),
//               fontSize: 11,
//               fontWeight: 600,
//               whiteSpace: 'nowrap'
//             }}
//           >
//             Coming soon
//           </Box>
//         )}
//       </Box>
//     </>
//   );

//   const tileSx = {
//     position: 'relative',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'flex-start',
//     justifyContent: 'space-between',
//     gap: '10px',
//     width: '100%',
//     height: '100%',
//     p: 'clamp(14px, 2.4vh, 24px)',
//     textAlign: 'left',
//     textDecoration: 'none',
//     borderRadius: '18px',
//     border: to ? '1px solid #dce7e0' : '1px dashed #cbd6cf',
//     bgcolor: featured ? '#1c5b43' : to ? '#ffffff' : 'transparent',
//     [COMPACT]: { flexDirection: 'row', alignItems: 'center', gap: '12px', p: '8px 14px' }
//   } as const;

//   if (!to) {
//     return <Box sx={tileSx}>{content}</Box>;
//   }

//   return (
//     <ButtonBase
//       component={Link}
//       to={to}
//       sx={{
//         ...tileSx,
//         borderColor: featured ? '#1c5b43' : '#dce7e0',
//         transition: 'transform .18s, box-shadow .18s, border-color .18s',
//         '& .tile-arrow': { transition: 'transform .18s' },
//         '&:hover': {
//           transform: 'translateY(-2px)',
//           borderColor: '#78b793',
//           boxShadow: '0 14px 30px rgba(18, 61, 43, 0.12)'
//         },
//         '&:hover .tile-arrow': { transform: 'translate(2px, -2px)' },
//         '&:focus-visible': { outline: '3px solid #438b61', outlineOffset: '2px' },
//         '@media (prefers-reduced-motion: reduce)': {
//           transition: 'none',
//           '&:hover': { transform: 'none' },
//           '& .tile-arrow': { transition: 'none' }
//         }
//       }}
//     >
//       {content}
//     </ButtonBase>
//   );
// };

// const LandingPage = () => {
//   const { isLoggedIn } = useAuth();

//   return (
//     <Box
//       sx={{
//         display: 'grid',
//         gridTemplateColumns: 'minmax(0, 1fr)',
//         gridTemplateRows: 'auto minmax(min-content, 1fr)',
//         height: '100vh',
//         '@supports (height: 100dvh)': { height: '100dvh' },
//         // Scrolls only if content cannot fit (very small window or heavy zoom), so nothing gets cut off.
//         overflow: 'auto',
//         bgcolor: '#f3f7f4',
//         '& *, & *::before, & *::after': { boxSizing: 'border-box' },
//         [SPLIT]: { gridTemplateColumns: 'minmax(300px, 40%) minmax(0, 1fr)', gridTemplateRows: 'minmax(min-content, 1fr)' }
//       }}
//     >
//       {/* Brand panel: top band in portrait, left column in landscape */}
//       <Box
//         component="header"
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           gap: 'clamp(12px, 2.5vh, 28px)',
//           p: 'clamp(16px, 3.5vh, 40px) clamp(16px, 4vw, 56px)',
//           background: 'radial-gradient(circle at 100% 0%, #1f6b4d 0%, #123d2d 45%, #0c2b20 100%)',
//           [SPLIT]: { justifyContent: 'space-between' },
//           [SHORT]: { gap: '10px', p: '14px clamp(16px, 4vw, 40px)' },
//           '@media (orientation: landscape) and (max-height: 500px)': { justifyContent: 'center', gap: '24px' }
//         }}
//       >
//         <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//             <Box
//               sx={{
//                 display: 'grid',
//                 placeItems: 'center',
//                 width: 40,
//                 height: 40,
//                 borderRadius: '13px',
//                 bgcolor: '#d9f4e4',
//                 color: '#1b5b43'
//               }}
//             >
//               <ScanFace size={23} aria-hidden />
//             </Box>
//             <Box>
//               <Box sx={{ color: ink('#ffffff'), fontSize: 18, fontWeight: 750, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
//                 Presence
//               </Box>
//               <Box sx={{ mt: '3px', color: ink('#a9c9b9'), fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', whiteSpace: 'nowrap' }}>
//                 ATTENDANCE SUITE
//               </Box>
//             </Box>
//           </Box>

//           <ButtonBase
//             component={Link}
//             to={isLoggedIn ? '/attendance/dashboard' : '/login'}
//             sx={{
//               display: 'inline-flex',
//               gap: '6px',
//               minHeight: 42,
//               px: '16px',
//               borderRadius: '12px',
//               bgcolor: '#d9f4e4',
//               color: ink('#123d2d'),
//               fontFamily: 'inherit',
//               fontSize: 13,
//               fontWeight: 700,
//               whiteSpace: 'nowrap',
//               '&:hover': { bgcolor: '#c3ecd4' },
//               '&:focus-visible': { outline: '3px solid #ffffff', outlineOffset: '2px' }
//             }}
//           >
//             {isLoggedIn ? 'Open workspace' : 'Sign in'}
//             <ArrowUpRight size={16} aria-hidden />
//           </ButtonBase>
//         </Box>

//         <Box
//           sx={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: 'clamp(10px, 3vh, 32px)',
//             // Tablet portrait: headline and clock sit side by side
//             '@media (min-width: 600px) and (orientation: portrait)': {
//               flexDirection: 'row',
//               alignItems: 'center',
//               justifyContent: 'space-between'
//             }
//           }}
//         >
//           <Box>
//             <Box
//               component="h1"
//               sx={{
//                 m: 0,
//                 maxWidth: '11em',
//                 color: ink('#ffffff'),
//                 fontSize: 'clamp(26px, min(4.4vw, 8vh), 64px)',
//                 fontWeight: 700,
//                 letterSpacing: '-0.045em',
//                 lineHeight: 1.07,
//                 textWrap: 'balance',
//                 '@media (orientation: portrait)': { fontSize: 'clamp(24px, min(6vw, 4.6vh), 48px)' }
//               }}
//             >
//               A better workday starts here.
//             </Box>
//             <Box
//               component="p"
//               sx={{
//                 m: 0,
//                 mt: '14px',
//                 maxWidth: '30em',
//                 color: ink('#c4ddd0'),
//                 fontSize: 'clamp(13px, 2vh, 16px)',
//                 lineHeight: 1.6,
//                 '@media (max-width: 599.95px), (max-height: 560px)': { display: 'none' }
//               }}
//             >
//               Manage attendance, support your team, and stay on top of the day.
//             </Box>
//           </Box>
//           <Box sx={{ display: 'flex', [PHONE]: { display: 'none' }, '@media (max-width: 599.95px) and (min-height: 880px)': { display: 'flex' } }}>
//             <LiveClock />
//           </Box>
//         </Box>

//         <Box
//           sx={{
//             display: 'none',
//             alignItems: 'center',
//             gap: '8px',
//             color: ink('#a9c9b9'),
//             fontSize: 12,
//             [SPLIT]: { display: 'flex' },
//             '@media (max-height: 500px)': { display: 'none' }
//           }}
//         >
//           <ShieldCheck size={16} aria-hidden />
//           Employee workspaces are protected. Sign-in is required.
//         </Box>
//       </Box>

//       <Box
//         component="main"
//         sx={{
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//           width: '100%',
//           maxWidth: 920,
//           mx: 'auto',
//           p: 'clamp(12px, 3.5vh, 40px) clamp(12px, 3vw, 48px)',
//           [SHORT]: { p: '12px clamp(12px, 2.5vw, 32px)' }
//         }}
//       >
//         <Box sx={{ mb: 'clamp(10px, 2vh, 20px)', '@media (max-height: 500px)': { display: 'none' } }}>
//           <Box component="h2" sx={{ m: 0, color: ink('#172923'), fontSize: 'clamp(18px, 3vh, 24px)', letterSpacing: '-0.03em' }}>
//             Choose a workspace
//           </Box>
//           <Box component="p" sx={{ m: 0, mt: '2px', color: ink('#5f7067'), fontSize: 13, [SHORT]: { display: 'none' } }}>
//             Select a service to continue. You may be asked to sign in.
//           </Box>
//         </Box>

//         <Box
//           component="nav"
//           aria-label="Workspaces"
//           sx={{
//             display: 'grid',
//             flex: 1,
//             maxHeight: 660,
//             gap: 'clamp(8px, 1.6vh, 16px)',
//             gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
//             gridTemplateRows: 'minmax(min-content, 1.15fr) repeat(2, minmax(min-content, 1fr))',
//             '& > :first-child': { gridColumn: '1 / -1' },
//             [PHONE]: {
//               gridTemplateColumns: 'minmax(0, 1fr)',
//               gridTemplateRows: 'repeat(5, minmax(min-content, 1fr))',
//               maxHeight: 480
//             }
//           }}
//         >
//           {modules.map((module) => (
//             <WorkspaceTile key={module.title} module={module} />
//           ))}
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default LandingPage;



import { useEffect, useState } from 'react';
import { Box, ButtonBase } from '@mui/material';
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  Moon,
  ScanFace,
  ShieldCheck,
  Sun,
  UsersRound,
  type LucideIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';
import useAuth from 'hooks/useAuth';

type WorkspacePage = {
  icon: LucideIcon;
  title: string;
  description: string;
  to: string;
  color: string;
  tint: string;
};

// Same pages, same order as the sidebar. Check each path against your router.
const pages: WorkspacePage[] = [
  {
    icon: LayoutDashboard,
    title: 'Dashboard',
    description: 'See today’s attendance at a glance.',
    to: '/attendance/dashboard',
    color: '#2563eb',
    tint: '#e8f0ff'
  },
  {
    icon: ClipboardCheck,
    title: 'Approvals',
    description: 'Review and act on pending requests.',
    to: '/attendance/activity/request/attendance_approvals',
    color: '#0f8a5f',
    tint: '#e2f7ee'
  },
  {
    icon: UsersRound,
    title: 'Employees',
    description: 'Find employee profiles and details.',
    to: '/attendance/activity/request/register_page',
    color: '#7c3aed',
    tint: '#f1eaff'
  },
  {
    icon: FileText,
    title: 'Attendance Records',
    description: 'Look up daily attendance history.',
    to: '/attendance/activity/request/attendance_page',
    color: '#c2580c',
    tint: '#fff0e3'
  },
  {
    icon: ShieldCheck,
    title: 'Proxy Logs',
    description: 'Check logged proxy activity.',
    to: '/attendance/activity/request/proxy_logs',
    color: '#d6336c',
    tint: '#ffe9f1'
  }
];

// Media queries are written out so custom theme breakpoints cannot change the layout.
const PHONE = '@media (max-width: 599.95px)';
const WIDE = '@media (min-width: 1000px)';
const SHORT = '@media (max-height: 640px)';
const LOW_LANDSCAPE = '@media (min-width: 600px) and (max-height: 500px)';

// !important keeps global text colour rules from overriding these.
const ink = (color: string) => `${color} !important`;

const useNow = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return now;
};

const getMoment = (hour: number) => {
  if (hour < 12) return { greeting: 'Good morning!', line: 'Let’s make today count.', icon: Sun };
  if (hour < 17) return { greeting: 'Good afternoon!', line: 'Keep the good work going.', icon: Sun };
  return { greeting: 'Good evening!', line: 'Here’s your day, all in one place.', icon: Moon };
};

const PageCard = ({ page }: { page: WorkspacePage }) => {
  const { icon: Icon, title, description, to, color, tint } = page;

  return (
    <ButtonBase
      component={Link}
      to={to}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        width: 'calc((100% - 32px) / 3)',
        minHeight: 'clamp(140px, 22vh, 210px)',
        p: '20px',
        textAlign: 'left',
        borderRadius: '20px',
        border: '1px solid #e4eaf5',
        bgcolor: '#ffffff',
        boxShadow: '0 10px 30px rgba(36, 62, 120, 0.06)',
        transition: 'transform .18s, box-shadow .18s, border-color .18s',
        '&:hover': { transform: 'translateY(-4px)', borderColor: color, boxShadow: '0 18px 36px rgba(36, 62, 120, 0.13)' },
        '&:focus-visible': { outline: `3px solid ${color}`, outlineOffset: '2px' },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
        [WIDE]: { width: 'auto' },
        [PHONE]: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: '12px',
          width: '100%',
          minHeight: 56,
          p: '9px 14px',
          borderRadius: '16px'
        },
        [LOW_LANDSCAPE]: { width: 'calc((100% - 48px) / 5)', minHeight: 124, p: '12px' }
      }}
    >
      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
          width: 48,
          height: 48,
          borderRadius: '15px',
          bgcolor: tint,
          color,
          [PHONE]: { width: 38, height: 38, borderRadius: '12px' },
          [LOW_LANDSCAPE]: { width: 38, height: 38, borderRadius: '12px' }
        }}
      >
        <Icon size={22} aria-hidden />
      </Box>

      <Box component="span" sx={{ display: 'block', flex: 1, minWidth: 0, mt: '14px', [PHONE]: { mt: 0 }, [LOW_LANDSCAPE]: { mt: '10px' } }}>
        <Box component="span" sx={{ display: 'block', color: ink('#16233f'), fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>
          {title}
        </Box>
        <Box
          component="span"
          sx={{
            display: 'block',
            mt: '5px',
            color: ink('#586783'),
            fontSize: 13,
            lineHeight: 1.45,
            [PHONE]: { mt: '1px', fontSize: 12 },
            '@media (max-width: 599.95px) and (max-height: 700px), (max-height: 500px)': { display: 'none' }
          }}
        >
          {description}
        </Box>
      </Box>

      <Box component="span" sx={{ display: 'flex', flexShrink: 0, mt: '10px', color, [PHONE]: { mt: 0 }, [LOW_LANDSCAPE]: { display: 'none' }, '@media (min-width: 600px) and (max-width: 999.95px) and (max-height: 720px)': { display: 'none' } }}>
        <ArrowRight size={18} aria-hidden />
      </Box>
    </ButtonBase>
  );
};

const LandingPage = () => {
  const { isLoggedIn } = useAuth();
  const now = useNow();
  const { greeting, line, icon: MomentIcon } = getMoment(now.getHours());

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        '@supports (height: 100dvh)': { height: '100dvh' },
        // Scrolls only if content cannot fit (very small window or heavy zoom).
        overflow: 'auto',
        background:
          'radial-gradient(circle at 8% 12%, #dbeafe 0, transparent 38%), radial-gradient(circle at 94% 20%, #ffedd5 0, transparent 34%), radial-gradient(circle at 70% 100%, #ede9fe 0, transparent 38%), #f8faff',
        '& *, & *::before, & *::after': { boxSizing: 'border-box' }
      }}
    >
      <Box
        component="header"
        sx={{
          display: 'flex',
          flexShrink: 0,
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          width: '100%',
          maxWidth: 1240,
          mx: 'auto',
          p: '18px clamp(16px, 3vw, 32px)',
          [SHORT]: { py: '10px' }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
              width: 42,
              height: 42,
              '@media (max-width: 359.95px)': { width: 34, height: 34 },
              borderRadius: '13px',
              bgcolor: '#2563eb',
              color: '#ffffff'
            }}
          >
            <ScanFace size={23} aria-hidden />
          </Box>
          <Box>
            <Box sx={{ color: ink('#16233f'), fontSize: 18, fontWeight: 750, lineHeight: 1.15 }}>Presence</Box>
            <Box sx={{ color: ink('#65738f'), fontSize: 11, whiteSpace: 'nowrap', '@media (max-width: 359.95px)': { display: 'none' } }}>Attendance Suite</Box>
          </Box>
        </Box>

        <ButtonBase
          component={Link}
          to={isLoggedIn ? '/attendance/dashboard' : '/login'}
          sx={{
            display: 'inline-flex',
            gap: '6px',
            minHeight: 42,
            px: '18px',
            borderRadius: '999px',
            bgcolor: '#2563eb',
            color: ink('#ffffff'),
            fontFamily: 'inherit',
            fontSize: 13,
            fontWeight: 700,
            whiteSpace: 'nowrap',
            '&:hover': { bgcolor: '#1d4ed8' },
            '@media (max-width: 359.95px)': { px: '12px', fontSize: 12 },
            '&:focus-visible': { outline: '3px solid #16233f', outlineOffset: '2px' }
          }}
        >
          {isLoggedIn ? 'Open workspace' : 'Sign in'}
          <ArrowRight size={16} aria-hidden />
        </ButtonBase>
      </Box>

      <Box
        component="main"
        sx={{
          display: 'flex',
          flex: '1 0 auto',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(14px, 5vh, 56px)',
          width: '100%',
          maxWidth: 1240,
          mx: 'auto',
          p: '4px clamp(14px, 3vw, 32px) clamp(14px, 4vh, 48px)'
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              p: '7px 14px',
              borderRadius: '999px',
              border: '1px solid #fde3b5',
              bgcolor: '#fff7e8',
              color: ink('#8a5200'),
              fontSize: 12,
              fontWeight: 600,
              [SHORT]: { display: 'none' }
            }}
          >
            <MomentIcon size={15} aria-hidden />
            {now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
            {' · '}
            {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Box>
          <Box
            component="h1"
            sx={{
              m: 0,
              mt: 'clamp(8px, 2vh, 18px)',
              color: ink('#16233f'),
              fontFamily: 'inherit',
              fontSize: 'clamp(26px, min(5vw, 7vh), 54px)',
              fontWeight: 750,
              letterSpacing: '-0.035em',
              lineHeight: 1.15,
              [SHORT]: { mt: 0 }
            }}
          >
            {greeting}
            <Box component="span" sx={{ display: 'block', color: ink('#2563eb') }}>
              {line}
            </Box>
          </Box>
          <Box
            component="p"
            sx={{
              m: 0,
              mt: '12px',
              color: ink('#586783'),
              fontSize: 'clamp(13px, 2vh, 16px)',
              [SHORT]: { display: 'none' }
            }}
          >
            Where would you like to go?
          </Box>
        </Box>

        <Box
          component="nav"
          aria-label="Pages"
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '16px',
            width: '100%',
            [WIDE]: { display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' },
            [PHONE]: { gap: '8px' },
            [LOW_LANDSCAPE]: { gap: '12px' }
          }}
        >
          {pages.map((page) => (
            <PageCard key={page.title} page={page} />
          ))}
        </Box>

        {!isLoggedIn && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              color: ink('#65738f'),
              fontSize: 12,
              '@media (max-height: 700px)': { display: 'none' }
            }}
          >
            <ShieldCheck size={15} aria-hidden />
            Sign in to open any page.
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default LandingPage;