## Plan: Theme Toggle with Persistence

Add a dark/light theme toggle to the app, allowing users to switch between themes. The toggle will update the app’s appearance and save the user’s preference in localStorage, ensuring the chosen theme persists across sessions.

**Steps**
1. Add a theme toggle UI element (button or switch) to [index.html](index.html).
2. Define both dark and light theme styles in [style.css](style.css), using CSS classes or variables.
3. Update [app.js](app.js) to:
   - Listen for toggle events and switch the theme.
   - Apply the selected theme by updating the root or body class.
   - Save the user’s preference in localStorage.
   - On page load, check for a saved preference and apply it.
4. (Optional) Default to system theme if no preference is saved.

**Verification**
- Toggle updates the UI theme immediately.
- Refreshing the page retains the selected theme.
- Clearing localStorage resets to the default or system theme.
- Both themes are visually distinct and accessible.

**Decisions**
- Use localStorage for persistence.
- Switch themes by toggling a class on the root or body element.
- UI toggle will be a button for simplicity.

---

This plan should be saved as theme-toggle-plan.md.