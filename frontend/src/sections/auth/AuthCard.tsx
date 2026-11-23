import { Box } from '@mui/material';
import MainCard, { MainCardProps } from 'components/MainCard';

// ==============================|| AUTHENTICATION - CARD WRAPPER ||============================== //

const AuthCard = ({ children, ...other }: MainCardProps) => (
  <MainCard
    sx={{
      width: '100%',
      maxWidth: { xs: 460, lg: 480 },
      margin: 0,
      '& > *': {
        flexGrow: 1,
        flexBasis: '50%'
      },
      boxShadow: '0 24px 70px rgba(19, 34, 56, 0.09)',
      borderRadius: '24px',
      border: '1px solid #e8edf4',
      background: '#ffffff'
    }}
    content={false}
    {...other}
    border={false}
  >
    <Box sx={{ p: { xs: 2.75, sm: 3.5, md: 4 } }}>{children}</Box>
  </MainCard>
);

export default AuthCard;
