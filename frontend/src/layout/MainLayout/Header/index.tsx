import { ReactNode, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import { AppBar, AppBarProps, Box, useMediaQuery } from '@mui/material';
import AppBarStyled from './AppBarStyled';
import HeaderContent from './HeaderContent';
import { useSelector } from 'store';
// import { ThemeMode } from 'types/config';


interface HeaderProps {
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  isCollapsed?: boolean;
}

const Header = ({ isCollapsed, setIsCollapsed }: HeaderProps) => {
  const theme = useTheme();
  const downLG = useMediaQuery(theme.breakpoints.down('lg'));
  const menu = useSelector((state) => state.menu);
  const { drawerOpen } = menu;

  const headerContent = useMemo(() => <HeaderContent isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />, []);

  // const mainHeader: ReactNode = <Toolbar sx={{ minHeight: 28 }}>{headerContent}</Toolbar>;
  const mainHeader: ReactNode = (
    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', minHeight: 64 }}>
      {headerContent}
    </Box>
  );

  const appBar: AppBarProps = {
    className: 'ams-app-header',
    position: 'fixed',
    color: 'inherit',
    elevation: 0,
    sx: {
      borderBottom: '1px solid #27334a',
      zIndex: 1200,
      width: { xs: '100%' },
      minHeight: 64,
      height: 64,
      boxSizing: 'border-box',
      alignItems: 'center',
      px: { xs: 1, md: 2 },
      backgroundColor: '#111a2e',
      color: '#f7f9fc'
    }
  };

  return (
    <>
      {!downLG ? (
        <AppBarStyled open={drawerOpen} {...appBar}>
          {mainHeader}
        </AppBarStyled>
      ) : (
        <AppBar {...appBar}>{mainHeader}</AppBar>
      )}
    </>
  );
};

export default Header;
