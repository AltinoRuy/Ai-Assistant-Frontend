
"use client";

import { useRef, useState } from "react";

const MIN_SIDEBAR_WIDTH = 240;
const MAX_SIDEBAR_WIDTH = 420;
const INITIAL_SIDEBAR_WIDTH = 280;
const KEYBOARD_RESIZE_STEP = 10;

interface SidebarProps {
  isMobileMenuOpen: boolean;
  onMobileMenuClose: () => void;
}

export default function Sidebar({
  isMobileMenuOpen,
  onMobileMenuClose,
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(
    INITIAL_SIDEBAR_WIDTH,
  );
  const [isResizing, setIsResizing] = useState(false);

  const startXRef = useRef(0);
  const startWidthRef = useRef(INITIAL_SIDEBAR_WIDTH);

  function handleResizeStart(
    event: React.PointerEvent<HTMLDivElement>,
  ) {
    event.preventDefault();

    startXRef.current = event.clientX;
    startWidthRef.current = sidebarWidth;

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsResizing(true);
  }

  function handleResize(event: React.PointerEvent<HTMLDivElement>) {
    if (!isResizing) return;

    const difference = event.clientX - startXRef.current;

    const newWidth = Math.min(
      MAX_SIDEBAR_WIDTH,
      Math.max(
        MIN_SIDEBAR_WIDTH,
        startWidthRef.current + difference,
      ),
    );

    setSidebarWidth(newWidth);
  }

  function handleResizeEnd(
    event: React.PointerEvent<HTMLDivElement>,
  ) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setIsResizing(false);
  }

  function handleResizeKeyDown(
    event: React.KeyboardEvent<HTMLDivElement>,
  ) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();

    const difference =
      event.key === "ArrowRight"
        ? KEYBOARD_RESIZE_STEP
        : -KEYBOARD_RESIZE_STEP;

    setSidebarWidth((currentWidth) =>
      Math.min(
        MAX_SIDEBAR_WIDTH,
        Math.max(
          MIN_SIDEBAR_WIDTH,
          currentWidth + difference,
        ),
      ),
    );
  }

  return (
    <>
      {isMobileMenuOpen && (
        <button
          type="button"
          className="sidebar__overlay"
          onClick={onMobileMenuClose}
          aria-label="Close navigation menu"
        />
      )}

      <aside
        className={`sidebar ${
          isCollapsed ? "sidebar--collapsed" : ""
        } ${isResizing ? "sidebar--resizing" : ""} ${
          isMobileMenuOpen ? "sidebar--mobile-open" : ""
        }`}
        style={{ width: isCollapsed ? 80 : sidebarWidth }}
        aria-label="Main navigation"
      >
        <div className="sidebar__header">
          {!isCollapsed && (
            <span className="sidebar__brand">AI Assistant</span>
          )}

          <button
            type="button"
            className="sidebar__toggle"
            onClick={() => setIsCollapsed((current) => !current)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isCollapsed}
          >
            {isCollapsed ? "\u2192" : "\u2190"}
          </button>

          <button
            type="button"
            className="sidebar__mobile-close"
            onClick={onMobileMenuClose}
            aria-label="Close navigation menu"
          >
            {"\u00D7"}
          </button>
        </div>

        <nav className="sidebar__navigation" aria-label="Main menu">
          <button type="button" className="sidebar__item">
            <span aria-hidden="true">{"\uFF0B"}</span>
            {!isCollapsed && <span>New chat</span>}
          </button>
        </nav>

        {!isCollapsed && (
          <div className="sidebar__history">
            <h2 className="sidebar__section-title">
              Recent conversations
            </h2>
            <p className="sidebar__empty">
              Your conversations will appear here.
            </p>
          </div>
        )}

        <div className="sidebar__footer">
          <button type="button" className="sidebar__item">
            <span aria-hidden="true">{"\u2699"}</span>
            {!isCollapsed && <span>Settings</span>}
          </button>
        </div>

        {!isCollapsed && (
          <div
            className="sidebar__resize-handle"
            role="separator"
            aria-label="Resize sidebar"
            aria-orientation="vertical"
            aria-valuemin={MIN_SIDEBAR_WIDTH}
            aria-valuemax={MAX_SIDEBAR_WIDTH}
            aria-valuenow={sidebarWidth}
            tabIndex={0}
            onKeyDown={handleResizeKeyDown}
            onPointerDown={handleResizeStart}
            onPointerMove={handleResize}
            onPointerUp={handleResizeEnd}
            onPointerCancel={handleResizeEnd}
          />
        )}
      </aside>
    </>
  );
}
