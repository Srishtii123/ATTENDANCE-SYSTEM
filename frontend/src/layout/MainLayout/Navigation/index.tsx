import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from '../../../styles/Navigation.module.css';
import { LogOut, ChevronDown, ChevronRight, Menu, Home, Settings, Users, FileText, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { dispatch, useSelector } from 'store';
import { setSelectedApp } from 'store/reducers/customReducer/slice.menuSelectionSlice';
import { getPathNameList } from 'utils/functions';
import useScreenSize from 'hooks/useScreenSize';
import { attendanceMenuTree } from 'menu-items/attendanceMenu';
import { useNavigate } from 'react-router-dom';
import useAuth from 'hooks/useAuth';
import PresenceBrand from '../PresenceBrand';

interface MenuItem {
  id?: string;
  title: string;
  type: 'collapse' | 'group' | 'item';
  icon?: keyof typeof LucideIcons;
  url_path?: string;
  children?: MenuItem[];
}

const LucideIcons = {
  Home,
  Settings,
  Users,
  FileText,
  ClipboardCheck,
  ShieldCheck,
  Menu,
  LogOut,
  ChevronDown,
  ChevronRight
} as const;

const menuIcons: Record<string, keyof typeof LucideIcons> = {
  attendance_dashboard: 'Home',
  attendance_approvals: 'ClipboardCheck',
  attendance_employee_register: 'Users',
  attendance_page: 'FileText',
  attendance_proxy_logs: 'ShieldCheck'
};

const formatTitle = (title: string) => {
  return title
    .replace(/[-_]/g, ' ') // Replace hyphens and underscores with spaces
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

const MenuItemComponent: React.FC<{
  item: MenuItem;
  isCollapsed: boolean;
  activeItemId: string | null;
  setActiveItemId: (id: string | null) => void;
  setIsCollapsed: (value: boolean) => void;
}> = ({ item, isCollapsed, activeItemId, setActiveItemId, setIsCollapsed }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();

  const isActive = item.id === activeItemId;
  const icon = item.icon || (item.id ? menuIcons[item.id] : undefined);

  useEffect(() => {
    // Set active state based on current URL when component mounts
    if (item.url_path && location.pathname === item.url_path) {
      setActiveItemId(item.id || null);
    }
  }, [location.pathname]);

  const renderIcon = (icon: keyof typeof LucideIcons | string) => {
    const IconComponent = LucideIcons[icon as keyof typeof LucideIcons];
    return IconComponent ? (
      <div className={`${styles.iconWrapper} ${isActive ? styles.activeIcon : ''}`} aria-hidden="true">
        <IconComponent size={19} strokeWidth={1.8} />
      </div>
    ) : null;
  };

  if (item.type === 'collapse' && item.children) {
    return (
      <li className={`${styles.navItem} ${isActive ? styles.activeNavItem : ''}`}>
        <div
          className={`${styles.menuItem} ${isActive ? styles.active : ''}`}
          onClick={() => {
            setIsExpanded(!isExpanded);
            setActiveItemId(item.id || null);
          }}
          title={formatTitle(item.title)} // Add tooltip
          style={{ position: 'relative' }}
        >
          {isActive && <div className={styles.activeIndicator} />}
          {icon && <span className={styles.icon}>{renderIcon(icon)}</span>}
          {!isCollapsed && (
            <span className={isActive ? styles.activeText : ''}>
              {formatTitle(item.title)}
            </span>
          )}
          {isCollapsed ? (
            <ChevronRight size={16} color={isActive ? '#5DCAA5' : '#9a9a96'} />
          ) : isExpanded ? (
            <ChevronDown size={16} color={isActive ? '#5DCAA5' : '#9a9a96'} />
          ) : (
            <ChevronRight size={16} color={isActive ? '#5DCAA5' : '#9a9a96'} />
          )}
        </div>
        {isExpanded && !isCollapsed && (
          <ul className={styles.subMenu}>
            {item.children.map((child, idx) => (
              <MenuItemComponent
                key={child.id || idx}
                item={child}
                isCollapsed={isCollapsed}
                activeItemId={activeItemId}
                setActiveItemId={setActiveItemId}
                setIsCollapsed={setIsCollapsed}
              />
            ))}
          </ul>
        )}
      </li>
    );
  }

  if (item.type === 'item') {
    const hasSelectedChild = item.children?.some((child) => {
      const childPath = child.url_path;
      return childPath && location.pathname.startsWith(childPath);
    });

    return (
      <li className={`${styles.navItem} ${isActive || hasSelectedChild ? styles.activeNavItem : ''}`}>
        <Link
          to={item.url_path || '#'}
          className={`${styles.menuItem} ${isActive || hasSelectedChild ? styles.active : ''}`}
          onClick={() => {
            setActiveItemId(item.id || null);
            // setIsCollapsed(true);
          }}
          title={formatTitle(item.title)}
        >
          {(isActive || hasSelectedChild) && <div className={styles.activeIndicator} />}
          {icon && <span className={styles.icon}>{renderIcon(icon)}</span>}

          {!isCollapsed && (
            <span className={`${styles.menuText} ${isActive || hasSelectedChild ? styles.activeText : ''}`}>
              {formatTitle(item.title)}
            </span>
          )}
          {/* sub small items arrow */}
          {/* {!isCollapsed && <ChevronRight size={16} className={styles.chevron} />} */}
        </Link>
      </li>
    );
  }

  if (item.type === 'group' && item.children) {
    return (
      <>
        {!isCollapsed && <div className={styles.groupTitle}>{item.title}</div>}
        {item.children.map((child, idx) => (
          <MenuItemComponent
            key={child.id || idx}
            item={child}
            isCollapsed={isCollapsed}
            activeItemId={activeItemId}
            setActiveItemId={setActiveItemId}
            setIsCollapsed={setIsCollapsed}
          />
        ))}
      </>
    );
  }

  return null;
};

interface NavigationProps {
  isMobile?: boolean;
  onClose?: () => void;
  setIsCollapsed?: (value: boolean) => void;
  isCollapsed?: boolean;
}

const Navigation = ({ onClose, isCollapsed, setIsCollapsed }: NavigationProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const { app } = useSelector((state) => state.menuSelectionSlice);
  // const [isCollapsed, setIsCollapsed] = useState(isMobile);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [, setWindowWidth] = useState(window.innerWidth);
  const { isMobile } = useScreenSize();

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const pathNameList = getPathNameList(location.pathname);
    dispatch(setSelectedApp(pathNameList[0]));
  }, [location.pathname]);

  useEffect(() => {
    handlerMenuItem();
  }, [app]);

  const handlerMenuItem = () => {
    if (app !== 'attendance') {
      setMenuItems([]);
      return;
    }

    const selectAppIndex = attendanceMenuTree.findIndex((eachApp) => eachApp?.url_path === app);
    if (selectAppIndex === -1) return;

    const { children = [] } = attendanceMenuTree[selectAppIndex];

    const itemsData = children.map((child) => ({
      ...child,
      title: typeof child.title === 'string' ? child.title : 'Untitled'
    }));

    setMenuItems(itemsData as MenuItem[]);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login', { state: { from: '' } });
    } catch (error) {
      console.error(error);
    }
  };

  const displayName = user?.username || user?.loginid || 'User';

  return (
    <div
      className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}
      style={{
        fontFamily: 'Inter, sans-serif',
        zIndex: 1000,
        backgroundColor: '#111a2e',
        color: '#dce4f2',
        marginTop: isMobile ? '64px' : '0',
        position: isMobile ? 'static' : 'fixed',
        top: isMobile ? 'unset' : '64px',
        left: isMobile ? 'unset' : '0',
        height: isMobile ? '100%' : 'calc(100vh - 64px)',
        paddingLeft: 8,
        paddingRight: 8
      }}
    >
      {!isMobile && (
        <div className={styles.brandHeader} title="Presence Attendance Suite">
          <PresenceBrand compact={isCollapsed} />
          <button
            type="button"
            className={styles.collapseButton}
            onClick={() => setIsCollapsed?.(!(isCollapsed ?? false))}
            aria-label={isCollapsed ? 'Expand menu' : 'Collapse menu'}
            title={isCollapsed ? 'Expand menu' : 'Collapse menu'}
          >
            <Menu size={20} />
          </button>
        </div>
      )}
      <div className={styles.navScrollArea}>
        <ul className={styles.navList}>
          {menuItems.map((item, index) => (
            <MenuItemComponent
              key={item.id || index}
              item={{
                ...item,
                title: item.title.replace(/\s+/g, ' ').trim()
              }}
              isCollapsed={isCollapsed ?? true}
              activeItemId={activeItemId}
              setActiveItemId={setActiveItemId}
              setIsCollapsed={setIsCollapsed ?? (() => {})}
            />
          ))}
        </ul>
      </div>
      {!isMobile && (
        <div className={styles.accountSection}>
          <div className={`${styles.userCard} ${isCollapsed ? styles.compactUserCard : ''}`} title={displayName}>
            <div className={styles.userAvatar} aria-hidden="true">
              {displayName.charAt(0).toUpperCase()}
            </div>
            {!isCollapsed && (
              <div className={styles.userDetails}>
                <span className={styles.userName}>{displayName}</span>
                <span className={styles.userStatus}>Signed in</span>
              </div>
            )}
          </div>
          <button
            type="button"
            className={`${styles.logoutButton} ${isCollapsed ? styles.compactLogoutButton : ''}`}
            onClick={handleLogout}
            aria-label="Logout"
            title="Logout"
          >
            <span className={styles.logoutIcon} aria-hidden="true">
              <LogOut size={20} />
            </span>
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      )}
    </div>
  );
};

export default Navigation;
