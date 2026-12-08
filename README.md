# META SCHOOL — redesigned website

A complete visual rebuild of the supplied static website using semantic HTML, Bootstrap 5.3, and vanilla JavaScript.

## Run locally
1. Open this folder in VS Code.
2. Open `school.html` with the Live Server extension.
3. The other pages are linked through the shared navigation.

No npm, Node.js, React, Tailwind, or build step is required. Bootstrap CSS and its JavaScript bundle load from jsDelivr, so an internet connection is needed for those CDN files.

## Pages
- `school.html` — home, mission, student experiences, admissions
- `application.html` — application form layout
- `contactus.html` — contact details and message form
- `scholarship.html` — scholarship eligibility, application steps, benefits
- `payfess.html` — O-Level/A-Level fee calculator
- `portal.html` — sample student dashboard

## Important functionality notes
Application and contact forms currently validate in the browser and show a demonstration notice; they do not send data to a school server or email inbox. The fee checker calculates using the amounts included in the supplied site (O-Level UGX 500,000; A-Level UGX 1,000,000) and stores results only in the current page session. The student portal contains sample dashboard data, not a live account system.
