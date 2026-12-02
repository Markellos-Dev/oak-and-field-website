# Final checks

## Browser checks

- Chrome desktop: visually reviewed the Home, Services, About, and Contact pages. Images, typography, and content rendered correctly in the inspected views.
- Chrome responsive preview: Home inspected at 375px; navigation and content stack correctly in the inspected view.
- Contact opened with ?service=interiors: Interior refresh selected automatically.
- Entered fictional valid details and submitted: demo confirmation displayed.

## Automated checks

- JavaScript syntax check passed.
- All four pages have one H1, one title, and unique IDs.
- All local links, anchor targets, stylesheet/script/image references, and form-label targets resolve.
- Images have alternative text and dimension attributes; all three WebP files decode successfully.
- Script behavior checks passed for pages without a form, recognised/unrecognised service values, whitespace-only names, short trimmed messages, valid submission, form reset, and clearing old feedback.

## Limits

This is a static portfolio demo, not a CMS or live enquiry service. No information is sent or saved by the form. Published on GitHub Pages; see deployment checks below. No Lighthouse benchmark, full accessibility audit, or Safari/Firefox/device certification is claimed. Mobile visual review covered the homepage, not every page and every viewport.

## Deployment checks

- GitHub Pages deployment completed successfully from main / (root).
- All eleven text files were verified against the uploaded versions before the documentation update; all three image blob hashes matched local files.
- Live homepage styling and photography rendered correctly.
- Live Services-to-Contact link preselected Interior refresh.
- Valid fictional form input displayed the local demo confirmation.
- Live URL: https://markellos-dev.github.io/oak-and-field-website/
