# Oak & Field — company website

Project 2: an independent portfolio concept for a fictional property maintenance company, built with HTML, CSS, and JavaScript with AI assistance.

## Brief and scope

Inspired by the public Otono India company-website request on LinkedIn:
https://www.linkedin.com/posts/chetali-nagar_freelancedeveloper-websitedeveloper-wordpressdeveloper-activity-7491049567145349121-Y2vo

The request covers responsive company website development, performance, basic SEO, and deployment. This is our own interpretation for a different fictional business, not commissioned work or an affiliation. The listing's current hiring status is not verified.

## Live website

https://markellos-dev.github.io/oak-and-field-website/

Repository: https://github.com/Markellos-Dev/oak-and-field-website

## Preview

Open index.html in your browser. Keep the HTML, CSS, JavaScript, and assets folder together. No packages or build step are needed.

## Pages

- index.html: brand introduction and service overview.
- services.html: service details, FAQs, and contextual enquiry links.
- about.html: brand concept and process.
- contact.html: local demo form with required fields and validation.
- styles.css: foundation styles and responsive rules.
- design.css: final photographic layouts, typography, and responsive refinements.
- assets/: three locally stored AI-generated WebP images.
- script.js: service preselection and local enquiry handling.

## New concepts to learn

1. Relative links connect separate HTML documents instead of sections on one page.
2. One shared stylesheet creates a consistent design across the site.
3. aria-current="page" identifies the current navigation destination.
4. URLSearchParams reads a service choice from a URL like contact.html?service=interiors.
5. A form script checks that the form exists before accessing it, so it can safely load on every page.

## Acceptance criteria

- Every navigation and service link opens the correct page or section.
- Each page has a unique title, description, and one main heading.
- Mobile layout stacks without horizontal overflow.
- Keyboard users can reach links, FAQ controls, and form fields.
- Service enquiry links preselect the matching option.
- Invalid input is rejected; valid fictional input produces an honest local confirmation.
- No requests or storage writes occur when submitting; form stays disabled without JavaScript.

## Delivery status

The four-page static portfolio demo is finished locally. Chrome desktop views were visually reviewed for Home, Services, About, and Contact; the Home layout was also reviewed at 375px. The contact page's interior-service preselection and successful demo submission were verified in Chrome. Static link/asset and document structure checks are recorded in QA.md. Uploaded to GitHub and published with GitHub Pages. The live homepage, service navigation, service preselection, and demo submission were verified. No CMS, real enquiry delivery, pricing, reviews, credentials, or customer results are included. Shared header/footer markup is duplicated in the static files; a future component or templating step can remove that duplication.

## Portfolio description

An independent multi-page company website concept with consistent navigation, responsive photographic layouts, locally optimised AI-generated imagery, service-specific enquiry links, and a labelled demo form. Developed with AI assistance. Describe only your own contributions and skills you can explain.
