import './attendanceWorkspace.css';

export const attendanceShell = 'attendance-workspace';
export const attendanceShellInner = 'attendance-workspace-inner';
export const attendanceHeaderCard = 'attendance-header-card';
export const attendancePanel = 'attendance-panel';
export const attendanceGridPanel = 'attendance-grid-panel';
export const attendanceIconBox = 'attendance-icon-box';
export const attendanceTitle = 'attendance-page-title';
export const attendanceSubtitle = 'attendance-page-subtitle';
export const attendancePrimaryButton = 'attendance-primary-button';
export const attendancePageBackdrop = 'attendance-page-backdrop';

export const attendanceGridTheme = (windowWidth: number) => `
  .ag-theme-alpine {
    --ag-font-size: 13px;
    --ag-font-family: -apple-system, system-ui, sans-serif;
    --ag-background-color: var(--ams-panel);
    --ag-foreground-color: var(--ams-text);
    --ag-header-background-color: var(--ams-panel-soft);
    --ag-header-foreground-color: var(--ams-text);
    --ag-odd-row-background-color: var(--ams-panel);
    --ag-row-hover-color: var(--ams-panel-soft);
    --ag-selected-row-background-color: rgba(93, 202, 165, 0.14);
    --ag-row-border-color: var(--ams-border);
    --ag-border-color: var(--ams-border);
    --ag-cell-horizontal-padding: ${windowWidth < 768 ? '6px' : '12px'};
    --ag-header-height: 42px;
    --ag-row-height: ${windowWidth < 768 ? '44px' : '40px'};
    border: 1px solid var(--ams-border);
    border-radius: 12px;
    overflow: hidden;
  }

  .ag-theme-alpine .ag-header-cell-menu-button {
    opacity: 1 !important;
    visibility: visible !important;
    pointer-events: all !important;
    cursor: pointer !important;
  }

  .ag-theme-alpine .ag-menu {
    z-index: 10002 !important;
    position: absolute !important;
    background: var(--ams-panel);
    color: var(--ams-text);
    border: 1px solid var(--ams-border);
    border-radius: 10px;
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.22);
  }

  .ag-theme-alpine .ag-filter-body-wrapper {
    min-width: 200px;
    padding: 8px;
  }

  .ag-theme-alpine .ag-filter-apply-panel {
    border-top: 1px solid var(--ams-border);
    padding: 8px;
    background: var(--ams-panel-soft);
  }

  .ag-theme-alpine .ag-header-cell-text {
    font-weight: 700;
    font-size: ${windowWidth < 768 ? '11px' : '13px'};
    color: var(--ams-text);
  }

  .ag-theme-alpine .ag-popup {
    z-index: 10003 !important;
    position: fixed !important;
  }

  .ag-theme-alpine .ag-filter-wrapper {
    z-index: 10004 !important;
  }

  .ag-theme-alpine .ag-paging-panel {
    color: var(--ams-muted);
    border-top-color: var(--ams-border);
  }
`;
