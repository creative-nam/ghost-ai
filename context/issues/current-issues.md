 `@app/editor/layout.tsx` around lines 19 - 24, The sidebar stacking/layout in
Layout is causing the `ProjectSidebar` to cover the navbar toggle because it is
anchored at the top with a higher z-index than `EditorNavbar`. Update the
`Layout` composition so the sidebar starts below the 48px navbar offset or
adjust the navbar/sidebar z-order so the toggle remains clickable when
`isSidebarOpen` is true. Focus on the `ProjectSidebar` and `EditorNavbar`
placement/styling within `Layout`.

In `@components/editor/editor-navbar.tsx` around lines 16 - 18, The sidebar toggle
in editor-navbar.tsx is icon-only and needs an accessible name; update the
Button used with toggleSidebar to include an aria-label that reflects
isSidebarOpen (for example, “Open sidebar” or “Close sidebar”). Keep the label
tied to the existing PanelLeftOpen/PanelLeftClose state so screen readers can
identify the control’s purpose.
