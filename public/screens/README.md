# Real ClinicOS screenshots go here

The website's laptop/phone frames load real screenshots from this folder.
Drop PNGs with these exact names and they appear automatically (no code change).

## The ClinicOS app is already running for you
- URL: http://localhost:3000
- Login: **admin@demo.com** / **Demo@12345**
  (server on :5000 is connected to your live Atlas data)

Capture with **Win + Shift + S** (Snipping Tool), save as PNG.

## Files to add

### Web (laptop frames) — capture the browser content area, ~16:10, ideally 1600×1000
| File | ClinicOS screen to capture |
|---|---|
| `web-dashboard.png` | Dashboard (home after login) |
| `web-frontdesk.png` | Core → Patients (or Tokens / Appointments) |
| `web-ipd.png` | IPD → Ward Console (or Admissions / Bed Board) |
| `web-lab.png` | Laboratory → Lab Orders |
| `web-pharmacy.png` | Pharmacy → New Sale / Billing (POS) |
| `web-reports.png` | Reports & Analytics → Insights Dashboard |

### Mobile (phone frames) — portrait, ~9:19.5, e.g. 390×844 (Chrome DevTools device mode)
| File | ClinicOS Mobile screen |
|---|---|
| `app-tokens.png` | Tokens list |
| `app-attendance.png` | My Attendance |
| `app-payslip.png` | My Payslip |

> Tip for mobile shots without the phone: open the app in Chrome, press **F12 → Ctrl+Shift+M** (device toolbar), pick iPhone 12 Pro, then screenshot.

## Notes
- Until a file exists, its frame shows a clean placeholder (never a fake UI).
- Images are cropped to fill the frame from the **top**, so capture with the screen's header at the very top.
- Keep file sizes reasonable (< 500 KB each; PNG or optimized JPG named `.png` is fine).
