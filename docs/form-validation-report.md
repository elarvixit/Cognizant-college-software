# Form validation report

Date: 9 December 2026. Covers the website in `website/` as built from `source/`.

## 1. Forms found

Every page of the site (19 pages) was inspected for `<form>`, `<input>`, `<select>` and `<textarea>`.

| Page | Form | Status |
|---|---|---|
| `contact.html` | Admission enquiry (`#enquiryForm`) | **Covered: all 7 fields** |
| All other 18 pages | None | Nothing to validate |

The site has **no** login, registration, student/parent registration, application, password,
OTP, Aadhaar, date-of-birth or pincode fields. Staff manage content and read enquiries in the
Supabase dashboard, not on the website. The validator already supports adding these later
(see section 5); rules for them were not invented.

## 2. Field-by-field coverage (admission enquiry)

| Field | Required | Rule (matches the database check) | Blocked while typing | When errors appear |
|---|---|---|---|---|
| Student name | Yes | Letters (any script, Telugu included) and spaces only; up to 50 characters; at least 2 characters, because the database requires it | Digits and all symbols (dots, hyphens, apostrophes included), with a note; a space at the start; input stops at 50 | On leaving the field; repeated and trailing spaces tidied |
| Parent / guardian name | No | Letters and spaces only, up to 100 characters; no minimum | Same as student name | On leaving the field, only if something was typed |
| Mobile number | Yes | Indian mobile: 10 digits starting 6–9; +91 shown fixed in front | Letters and symbols; digits beyond 10; a typed, pasted or autofilled +91 / 91 / 0 prefix is dropped | Wrong first digit at once; "Mobile number must have 10 digits." on leaving; live counter "n / 10 digits"; green tick at 10 valid digits |
| Email | No | Up to 200 characters; one @, text before it, a domain with a dot and an ending of 2+ letters | Spaces | After a 0.7-second pause or on leaving the field: missing @, two @s, nothing before @, missing domain, incomplete domain |
| Program | No | One of the listed programmes or "Not sure yet" | n/a (dropdown) | n/a |
| Current class | No | One of the 5 listed options, or left blank | n/a (dropdown) | n/a |
| Message | No | Up to 2,000 characters | Input stops at 2,000 | Live counter "n / 2,000", highlighted at the limit |

States: normal, focus ring, green border and tick (valid), red border, red tint and message with
an icon (invalid), greyed out (disabled, for example the Send button while sending).
Accessibility: every message is linked to its field (`aria-describedby`), invalid fields carry
`aria-invalid`, and messages are announced politely to screen readers. No browser pop-ups are used.

Submitting: every field is checked again; if anything is wrong nothing is sent, all problems are
shown and the first one receives focus. The request sent to Supabase has the same 8 fields as
before; values are trimmed and the mobile number is sent as its 10 digits.

## 3. Test results (all passed)

Run in a browser against the local test database, with both simulated and real keyboard input.

| Case | Result |
|---|---|
| Page loads untouched | No messages, no colours |
| Tab through empty fields | No messages until the form is submitted |
| Empty submit | Blocked; "Please enter the student's name." and "Please enter the mobile number."; focus moves to student name |
| Name "  Ravi9 K.-'umar@ Reddy" (real typing) | Becomes "Ravi Kumar Reddy"; note shown, then cleared |
| Name of 65 characters typed | Stops at 50 |
| Student name of one letter, then fixed | "Please enter the full name." on leaving; cleared on the second letter |
| Parent name of one letter | Accepted |
| Name with repeated and trailing spaces | Tidied to "Ravi Kumar" |
| Telugu name | Accepted |
| Name of symbols only | Refused |
| Mobile: letters typed | Refused with a note |
| Mobile: 21 digits typed | Stops at 10 |
| Mobile: first digit 5 | "start with 6, 7, 8 or 9" at once |
| Mobile: 5 digits, then leave | "Mobile number must have 10 digits."; clears at 10 |
| Mobile: paste "+91 98480-12345", "098480 12345", " 9848012345 " | All become 9848012345 |
| Mobile: paste "abc!" | Refused with a note |
| Mobile: insert in the middle, Backspace, select-all and retype | All work normally |
| Email: "priya" while typing | No message until a pause, then "missing the @ symbol" |
| Email: "priya@", "priya@gmail", "a@@b.com", "@b.com", "a@b..com", "a@.com", "a@gmail.c" | Specific message for each |
| Email: typing the final ".com" | Error clears at once; green tick |
| Email: pasted with spaces | Spaces removed; accepted |
| Optional fields emptied | Return to neutral, no error |
| Message: 2,000 characters | Counter shows the limit is reached; no more input |
| Invalid submit (short mobile, incomplete email) | Blocked; nothing saved; focus on the first problem |
| Valid submit | Saved; request has the same 8 fields; form and all states reset |
| All 19 pages | Load with no script errors; Gurus still loads from Supabase |

Not tested on a physical phone; the field types (`inputmode="numeric"`, `inputmode="email"`,
`autocapitalize="words"`) open the right mobile keyboards by standard.

## 4. Questions for the institute (rules not invented)

1. Should **Current class** or **Program** be required? Today both are optional in the form and the database.
2. Should the form accept **non-Indian mobile numbers** (for NRI parents)? Today only Indian mobiles are accepted, matching the database rule.
3. If an online **application / registration form** is planned: which fields (Aadhaar, date of birth,
   address and pincode, previous marks), and what age or class eligibility rule applies?

## 5. For developers

The validator is `guardForm()` in `website/script.js`. Any form with `data-validate` can use it:
give each field `data-v="name|mobile|email|select|text"`, `required` if mandatory, and an error
element (`<p class="field__error">`) referenced from the field's `aria-describedby`. New field
types (for example Aadhaar with a 12-digit filter and counter) are added as one more entry in `RULES`.
No database, API, or Supabase setting was changed.
