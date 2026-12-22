# Ole Miss Directory Component: Profile List Layout

A new layout option for the Ole Miss directory component. It replaces the profile slider with a grid of cards and is based on **Option A** of the Figma "Profile List" mockup. In the CMS it will be offered alongside the slider as an additional layout choice.

## Demo

This repo is a static snapshot of `olemiss.edu`. To view it, serve the repo root and open both pages side by side:

```sh
python3 -m http.server 8765
```

- Current (slider): http://localhost:8765/olemiss.edu/marcomm/staff/index.html
- New (profile list): http://localhost:8765/olemiss.edu/marcomm/staff/profile-list.html

## Implementation notes

- **Markup.** Each department section keeps its existing heading. The slider is swapped for `<ul class="profile-list__items">` of `.profile-card` items, with the content in the left column and the photo on the right. The full markup pattern is documented at the top of the CSS file.
- **Styles.** All styles are in `olemiss.edu/assets/news-redesign/css/profile-list.css` and scoped to `.profile-list`, so the slider is unaffected. They reuse the theme's colors and breakpoints. No JavaScript is needed, because the theme only starts the slider on `.profile-feature-slider`.
- **Data.** Cards show the name, title, photo, office/department, campus, location, phone and email. All of it comes from the person's profile page (`olemiss.edu/profiles/<netid>.php`), and empty fields are left out.
- **Accessibility.** Checked against WCAG 2.1 AA:
  - Icons are hidden from screen readers and replaced with visually hidden labels.
  - Every color pair meets the minimum contrast.
  - A person who appears in more than one section keeps their `id` only on the first card.
- **Design reference.** The mockup screenshots are in `design/option-a/`.

## Next step

Port the markup into the Cascade directory format as a layout option (Slider | Profile Cards).
