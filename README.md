# Anand Sarolkar · Freelance design & development

Archivo, Manrope and Phosphor license notices are bundled in [public/licenses](public/licenses).

## Google Analytics

The production site uses Tag Manager container `GTM-5JQV8V72` and the GA4 web stream `G-K7KNQJ90V6`. The tag loads when a visitor allows analytics. Visitors can change their choice in the footer.

The router reports a separate page view for each screen, using paths such as `/services/web`. A navigation click within the homepage records a section selection. The container owns the Google tag configuration for this stream.

In GA4, use **Pages and screens** for service pages and case studies. In **Events**, look for `section_select`, `service_details_view`, `project_preview_open`, `enquiry_open`, `email_draft_requested`, `brief_copied` and `email_link_click`. A draft request measures the click to open the visitor's email app. Use an event-scoped custom dimension for `service_id` or `enquiry_type` to break down enquiry actions.
