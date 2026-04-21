# Component Contract: ContactForm

**Type**: Page-level form component
**File**: Used within `src/pages/Contact.jsx`

## Responsibilities

Collect and submit a contact inquiry to the Formspree endpoint. Display inline success
or error feedback. Enforce client-side validation on required fields.

## Props

*(No external props — form is self-contained within the Contact page)*

## Internal State (React Hook Form + submission status)

| State | Type | Description |
|---|---|---|
| Form fields | RHF state | Managed by `useForm()` |
| `submitStatus` | `'idle'` \| `'submitting'` \| `'success'` \| `'error'` | Controls feedback display |

## Fields

See `data-model.md` → ContactInquiry for complete field list and validation rules.

## Behavior Contracts

- Form ID sourced from `import.meta.env.VITE_FORMSPREE_FORM_ID`.
- Submit button: full-width, Orange primary variant, label `contact.form.submitButton`.
- While submitting: button shows loading state (disabled + spinner icon).
- On success: form fields are hidden; inline success message shown
  (`contact.success.message` i18n key).
- On error: form remains visible; inline error message shown above submit button
  (`contact.error.message` i18n key).
- Required field validation errors: displayed inline below each field.
- All field labels and error messages MUST be rendered via i18n keys (EN/AR).
- Multi-checkbox for "Services of Interest" MUST be keyboard navigable.

## Accessibility

- `<form>` with descriptive `aria-label="Contact inquiry form"`
- Each input: associated `<label>` via `htmlFor`/`id` pair
- Error messages: `role="alert"` and `aria-live="polite"` on the error container
- Success message: `role="status"` and `aria-live="polite"`
