# TODO - Frontend Responsiveness (MERN Job Portal)

## Phase 1: Sidebar + Layout Overlap (Mobile drawer)
- [x] Update `frontend/src/pages/StudentDashboard.jsx`
  - Remove/avoid fixed pixel main offsets that can overlap
  - Make desktop sidebar sizing safe
  - Keep mobile slide-in drawer with backdrop + auto-close on nav
  - Ensure main content uses `w-full` and no horizontal overflow
- [x] Update `frontend/src/pages/RecruiterDashboard.jsx`
  - Replace fixed sidebar layout that can overlap on smaller screens
  - Add mobile drawer behavior consistent with requirements
  - Ensure main content expands fluidly


## Phase 2: Cards + Typography Scaling
- [x] Audit/adjust dashboard card grids in Student/Recruiter dashboards to use responsive grids (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` etc.)
- [x] Add `min-w-0` to text containers and prevent overflow using truncation/wrapping where needed
- [ ] Ensure buttons become full-width on mobile in stacked sections

## Phase 3: Charts / ResponsiveContainer
- [ ] Tune fixed chart heights for mobile in `ProgressDashboard.jsx` and `ResumeATS.jsx` (no API/data changes)

## Phase 4: Navbar / Header
- [ ] Fix `Home.jsx` navbar spacing + prevent overflow

## Phase 5: Global safety improvements
- [ ] Add reduced-motion handling for heavy animations/background on mobile
- [ ] Ensure no horizontal scrolling on all pages via targeted CSS tweaks

## Phase 6: Verification
- [ ] Run `npm run build` and/or `npm run dev` for frontend
- [ ] Manual check key pages on mobile/tablet/desktop breakpoints

