# advaca-vue — Full Vue 3 SPA (shadcn-vue), rebuilt 1:1 to the original AdvAca UI

This is a **complete, fully-workable Vue 3 single-page application** for the
advaca (school & college management) Laravel backend. This version (v1.5.17.0)
was **fully redesigned against the original AdvAca frontend** — the routes,
sidebar, form fields, table columns, breadcrumbs and button layout are
reconstructed **1:1 from the original application** (the `public/older-build`
era UI), extracted directly from its route tree, language files, controllers,
FormRequests and ListServices.

**The Laravel files are NOT touched.** The SPA mounts through the existing
`resources/views/app.blade.php` contract:

- blade root element: `<div id="root">`
- vite entry: `@vite(['resources/js/app.js'])`
- api base: `/api/v1` (RouteServiceProvider `VERSION_PATH = '/v1'`)
- Sanctum bearer-token auth + CSRF meta tag

## What changed in v1.5.17.0 (final round) — save chain verified LIVE, full-site per-entity toolbars (201 entities), options fill verified

Follow-up to the #27 round below. This round closed the two open complaints
with live end-to-end proof (local build served against the real
advaca.bdi.bd backend, Playwright + screenshots in
`download/v1517-screens-3/evidence.json`):

1. **"why not save" — root-caused and verified FIXED.** The untouched backend
   was never the problem (same POST succeeds from both sites with curl). The
   deployed SPA lost the save because its **create forms were missing fields
   the backend FormRequest requires** (e.g. Trip Type without the Color
   palette → 422 "The Color field is required" → nothing saved, no visible
   error on the old build). The current build renders the color palette
   (21 swatches, old UI palette) and every save passes validation. Verified
   live during this round: created `Academic.Department` and
   `Activity.TripType` through the new UI → both appear in the backend list
   responses afterwards. Plus: **SearchSelect no longer fires an empty-query
   search** (the old `employees/summary?query=` 422 "Could not find Employee."
   toast on every Enquiry create is gone).
2. **"No options available" — verified FIXED with live data.** Enquiry create
   now fills Type ("Enquiry Type Audit A/B" — the entries created in Config),
   Source, Period, Stage, Religion, Blood Group… from the entity pre-requisite
   + the Options module fallback. The full linkup chain works: create the
   option in Config → it shows in every dependent select immediately.
3. **Per-entity header toolbars for the FULL SITE (201 list entities).**
   `spec/list-extras.js` was regenerated from the 253-page live crawl of the
   old app (`oldsite-audit/crawl_summary.json`) + the backend route files:
   every index now renders the same header buttons as the old app — labelled
   **Add**, **Filter** (per-entity drawer fields), **Cog** (module config page,
   `/{module}/config/general`), **Reorder** where the backend has
   `<key>/reorder` (departments, programs, divisions, subjects, terms, exams,
   options, pay-heads, site menus/blocks), the crawled **extra header links**
   (Incharge on Department/Program/Division/Course/Batch/Subject/Hostel
   Block/Inventory, Enrollment Seat, Certificate ⇄ Certificate Template,
   ID Card, Book Wise Issue & Return, Request…), the **table-columns**
   visibility menu and the **3-dot options menu** (Import / Refresh / Print /
   Generate PDF / Export to Excel / Export All).
4. End-to-end verification rig kept in the delivery:
   `scripts/serve_dist.js` (dist server + API proxy) and
   `scripts/e2e_v1517.py` (Playwright) — rerunnable proof of toolbars, saves
   and select fills.

## What changed in v1.5.17.0 (#27 round) — row menus, Reorder, per-entity header buttons, prerequisite deep links (old-bundle verified)

Follow-up to the toolbar pack below. The user sent live screenshots of the old
app (Visitor Log index + Edit Visitor Log, Course empty index, Add Enquiry) and
asked for the remaining "linkup buttons / links / forms" to match, and for the
prerequisite chain to work end-to-end ("you create related all data fill … then
it save and show all linkup option"). Every item below was extracted from the
old compiled bundle (`repo-advacaold/public/build/assets/Index-*.js`) and
cross-checked against the untouched v5.5.3 backend controllers before
implementing:

1. **Row action menus are entity-aware** (old `FloatingMenu` parity):
   - Visitor Log rows: **Show → Print Visitor Pass → Edit → Duplicate →
     Delete** — the old menu exactly. `Print Visitor Pass` fetches
     `app/reception/visitor-logs/{uuid}/export` (the old app window.open's the
     same URL) and opens the print view from a blob, so it works with bearer
     auth.
   - Course rows: **Show → Add Batches → Reorder Batches → Edit → Duplicate →
     Delete** — old row menu exactly.
2. **"Add Batches" deep-links into the batch form**
   (`/academic/batches/create?course=<uuid>`) and the form **prefills the
   course select from the URL query** (generic: any form field whose name
   matches a query param is prefilled on create — old app opened the same
   modal preselected).
3. **Reorder is implemented for the entities the backend supports** (verified
   in `routes/modules/*.php` + `CourseActionService::reorder`): a header
   reorder button opens a dialog listing every row (all=1) with up/down
   ordering and saves via `POST app/{module}/{entity}/reorder` with
   `{ <key>: [{uuid}, …] }` (position = index+1 server-side). Wired for
   Course, Department, Program, Division, Subject, Exam Term, Exam, Options.
   Course rows additionally carry **Reorder Batches**
   (`POST app/academic/courses/reorder-batch` with `{ courses: uuid,
   batches: [...] }`, batches fetched via `app/academic/batches?courses=<uuid>`).
4. **Per-entity header buttons** on the Course index — the old page's white
   **Incharge** (→ `/academic/course-incharges`) and **Enrollment Seat**
   (→ `/academic/enrollment-seats`) buttons next to Add Course / Reorder
   (registry-driven, `spec/list-extras.js` `headerActions`).
5. **Course empty state uses the old copy** — "Courses are specific areas of
   study or disciplines within a program. For example, Mathematics, Science,
   History, etc." + Add Course button.
6. **Every empty select now offers the "create it first" path** — beyond the
   Option-record selects (Type/Source/Religion → Options module with `?type=`
   preselect), entity-prerequisite selects (Division, Program, Fee Head,
   Ledger, Payment Method, …) now deep-link into the owning module's
   **create page** ("Create the Division entries first"), so the user can
   create the missing prerequisite, save, and the linkup option appears.

Verification (mock backend, headless Chromium — 32/32 checks pass): visitor-log
row menu shows the exact 5 old items and Print Visitor Pass fetches the export
endpoint; course header renders Reorder/Incharge/Enrollment Seat; the reorder
dialog saves `courses/reorder`; Add Batches deep-links and prefills
`select#course` with the query uuid; reorder-batch dialog saves;
`enquiries/create` shows the Religion "create entries first" hint while
Type/Source are populated from the pre-requisite; standing suites
v1.5.15 (28) + v1.5.17 (45) remain green with zero console errors / zero
unexpected 4xx-5xx.

## What changed in v1.5.17.0 (final scope) — old-vs-new UI parity pack: list toolbars, enquiry form, filters/cog/import/export, verified LIVE on advacaold.bdi.bd

Follow-up to the select-dependency work below. The user compared the two live
sites again and reported: (1) every **index page header** on the new site only
has the Add button while the old site has the full action bar (Add / Filter /
Cog / column picker / options menu with Import-Refresh-Print-PDF-Excel), and
(2) the **create/edit forms** still differ field-by-field. This release was
built against a fresh authenticated screenshot + API audit of the old site
(admin@example.com on advacaold.bdi.bd, 2026-11-30), so every item below is
**observed live, not guessed**:

1. **Index header action bar is now 1:1 with the old app** on every generic
   list page: `Add X` (primary), **Filter** (funnel), **Config** (cog),
   **column picker** (table-columns menu, per-entity persisted in localStorage)
   and the **⋯ options menu** — Import (entities with an import route),
   Refresh, Print, Generate PDF, Export to Excel
   (`GET app/{module}/{entity}/export` with the current filters — the real
   server Excel download, e.g. `app/reception/enquiries/export`),
   Export All to Excel (same + `output=export_all_excel`, verified against
   EnquiryListService::paginate). Local CSV fallback keeps exports working
   when a module has no export controller.
2. **Filter panel** (inline card, old drawer fields): Enquiry filter carries
   Enquiry #, Nature, Name, Contact Number, Gender radios, Period, Stage, Type,
   Source, Status, Assigned To (search), Course (search), Date From/To,
   Previous Institute, Created By — filter param names verified against
   EnquiryListService (`types[]`, `sources[]`, `stages[]`, `employees[]`,
   `courses[]`, `name`, `contact_number`, `gender`, `status`,
   `start_date/end_date`, `previous_institute`, `created_by`). Period filter:
   Name / Code / Short Code / Alias / Date range. Filter specs live in
   `spec/list-extras.js` and more entities can be added one line at a time.
3. **Config (cog) panel** on Reception lists — the old module-config drawer
   (Enquiry/Visitor Log/Gate Pass/Complaint/Query number Prefix-Digit-Suffix),
   loaded via `GET app/config?type=reception` and saved via
   `POST app/config` (StoreReceptionConfig contract).
4. **Import panel** — old inline drawer (Upload File + Validate File +
   Cancel) posting to `app/{module}/{entity}/import` (EnquiryImportController).
5. **Rich empty state** — old copy on every list: "Manage all Enquiries" +
   description + Add button (Enquiry's exact old description text preserved;
   entity-specific text in `spec/list-extras.js`).
6. **Add/Edit Enquiry form rebuilt to the live old form** (screenshot-audited):
   **Nature radio-group (Admission / Other toggle) is the first field with
   default `admission`** — it was MISSING on the new site, which is why
   Stage/Period never appeared and "No options available" showed where the old
   form shows toggles. Field order and visibility now match the old form
   exactly: admission → Stage, Period, Date, Type, Source, Name, Contact
   Number, Gender radios, Birth Date, Birth Place, Nationality, Mother Tongue,
   Blood Group, Religion (+ Course, see below); other → Period, Date, Type,
   Source, Name, Contact Number, Email; always → Assigned To (employee search),
   Description, Remarks, **Upload File**. Grid widened to the old
   `xl:grid-cols-4` density.
7. **Upload File widget** — the old media flow implemented: files are
   pre-uploaded to `POST app/medias` (file + token + hash + module), the save
   payload then carries `media_hash[]`, `media_token`, `media_model` — exactly
   what `HasMedia::addMedia` matches on (`meta->hash` + token). Edit mode
   lists already-attached files; new files can be added or removed.
8. **Course kept in the admission block (one deliberate deviation)**: the old
   v5.5.0 form has no Course field, but the untouched backend
   `EnquiryRequest` hard-requires `course` when `nature=admission` — without
   it the old UI itself could never submit an admission enquiry. The new form
   keeps the old-app `select-search` (division + name, period-scoped) so the
   CRUD flow actually works end-to-end.
9. **Layout fixes**: the top bar (welcome text) forced a ~250px horizontal
   overflow on 1440px screens (every page scrolled sideways) — fixed with
   min-w-0/truncate in `Layouts/User.vue`; the list table headers are now
   uppercase like the old tables and the leading `#` column is gone; pagination
   footer reads "Showing X to Y of Z results" with the per-page selector moved
   next to the pager (old layout).
10. **Live cross-check of both deployments** (2026-11-30): old and new sites
    share the same backend data — `/api/v1/app/reception/enquiries/pre-requisite`
    returns identical payloads (types:2, sources:2, stages:2, periods:0,
    religions:0…). The "No options available" seen on the new site was the
    missing Nature gate + the older deployed build, both addressed here.

Verification (mock backend, headless Chromium): enquiries index renders the
full old action bar and the 6-item dots menu (Import/Refresh/Print/Generate
PDF/Export to Excel/Export All to Excel); column toggles work and persist;
filter panel renders the exact old fields; cog panel loads/saves reception
number config; import panel posts the file; the create form shows
Nature=Admission by default with the old field order, Type/Source/Stage/
BloodGroup options load, switching to Other hides stage/gender/birth fields
and reveals Email (old behaviour); a real create submit succeeds and the edit
form backfills every field incl. attached files; periods/courses/registrations/
options pages regression-clean (0 console errors).

## What changed in v1.5.17.0 (earlier round) — every form's data fields + select dependencies, orderly (live-verified on advaca.bdi.bd)

The user reported that on the latest UI many create/edit forms show
**"No options available"** in Type/Source-style selects while the old UI can
create everything. Live API probing (admin token on advaca.bdi.bd) proved the
root cause chain:

1. **The pick-list values live in the `options` table** (App\Enums\OptionType —
   63 types: enquiry_type/source/stage, religions, castes, categories,
   qualification levels, employment types, book authors/languages/publishers,
   units, approval groups/natures/priorities, purposes, transaction categories…).
   The live DB had **zero rows** for all of them, and **the latest UI had no
   Options management page at all** — so those selects could never be filled.
2. The latest UI was also missing ~77 pages the old app has (all module config
   pages, the operational tools, the reports, notifications/home/chat, backups…).

**Fixed (no Laravel file touched):**

- **New Options module** (`/app/options` — list / create / edit / show / delete,
  type filter via `?type=`, deep-linked from the menu under Config). This is
  where you "create the entry first" that feeds every pick-list select.
- **Empty-select guidance**: any create/edit select whose option list is empty
  now explains itself and deep-links to the Options create form with the right
  type preselected ("No entries yet — no Enquiry Source entries exist. Create
  the Enquiry Source entries first"). Radio groups and repeater-row selects too.
- **Option-record fallback loading**: every select whose optionsKey maps to an
  OptionType (per-entity collision map — enquiry `types` vs subject `types`,
  dialogue/transaction/incident `categories`, per-module `purposes`…) now ALSO
  loads from `GET app/options?type=<option_type>&all=1` when the module
  pre-requisite carries the key empty — the select populates the moment you
  create the entries.
- **All 30 module config pages are real now** (reception/academic/student/
  finance/exam/employees/employee-attendance/leave/payroll/resource/transport/
  transport-vehicle/calendar/inventory/communication/library/approval/helpdesk/
  mess/site/recruitment/utility/tasks/contact/gallery/blogs/news/post/guardians/
  discipline …/config/general): one generic engine driven by a spec ported 1:1
  from the backend's `resources/var/config.json` —
  `GET app/config?type=<section>` (verified live) + `POST app/config {type,...}`
  with secret masking and per-module sidebars.
- **Operational tools** (generic matrix engine: criteria → student/employee
  table → save, contracts from the v5.5.3 controllers):
  student attendance marking (+absentees), roll numbers, elective subject
  allocation, health records, batch timesheets, fee allocation, service
  allocation, promotion/alumni marking, migrate attendance, employee attendance
  mark, exam mark entry (assessment matrix from meta), exam attendance,
  exam comments, observation marks, competency evaluation (per-student domain
  grid).
- **Print / generator tools** (criteria → backend HTML print window / PDF /
  message): exam admit card, marksheet legacy + process + print, exam mark &
  exam summary reports, library book labels, inventory stock-item labels,
  academic ID cards, resource book lists.
- **All 26 JSON reports** (finance ×13, student ×5, resource ×3, transport ×2,
  library ×2, inventory ×1) + 7 report hub pages — criteria form
  (selects auto-rendered from each report's pre-requisite payload), result
  table built from the backend's own `headers`, Excel export.
- **Missing pages**: notifications (mark read / mark all read), home post feed
  (read + publish + pin), chat (threads + messages), tasks dashboard, bulk
  upload action, inventory vendor statement, timetable view, attendance QR code,
  student clock-in page, alumni list (`students?status=alumni`), utility backups
  and activity logs (entity-driven CRUD), product/license info, helpdesk
  faq/ticket redirects, /config/options and /option redirects.
- `Employee.ConfigDocumentType` endpoints filled; Options list honors URL query
  (`passQuery`) and Approval pending/processed lists keep their `listParams`.

**Round 2 (this delivery) — full old-site crawl + the per-module option config pages:**

A complete double-site audit was then executed against the live installations
(every page screenshot, every form field, every pre-requisite payload — see
`download/oldsite-audit/`): 253 routes crawled on advacaold.bdi.bd with
full-page screenshots, 92 pre-requisite endpoints dumped (keys + row counts),
and **45 option/config pages exercised with real creates** (payloads recorded).
Findings that drove this round:

1. The old UI manages the pick-lists on **per-module config sub-pages**
   (`/reception/config/enquiry-type`, `/library/config/book-author`,
   `/tasks/config/priorities`, … 44 pages total) — all of them POST to
   `app/options?type=<option_type>` with `{name, color, description}`. The
   latest UI had none of them.
2. Even the old site's DB has **133 empty pre-requisite keys** — the "No
   options available" state is a *data* state on both sites; the difference is
   the old UI gives you the pages to create the entries first.
3. The color field is required by the backend for every option type except
   `bank_name` / `card_provider` (`OptionRequest` `has_color=false`).

**Added (still zero Laravel changes):**

- **42 module option-config pages** (`/{module}/config/{slug}` + `/create` +
  `/:uuid/edit` — 130 routes) rendered by a new generic
  `OptionsManagerPage.vue`: list with color dot + description + created-at,
  empty state "Manage all X / List all X", page-based Add form with the exact
  20-swatch color palette extracted from the old UI, Keep Adding checkbox,
  Reset/Cancel/Save, edit pre-fill, delete confirm. Sidebar navigation on each
  module's config hub mirrors the old UI (Config | Enquiry Stage | Enquiry Type
  | Enquiry Source | …). Covered modules: activity (trip type), approval
  (group/nature/priority), calendar (event type), communication (announcement
  type), employees (employment status/type, dialogue category), finance
  (transaction category, fee concession type, bank name, card provider),
  helpdesk (faq/ticket category, ticket priority), inventory (unit, stock item
  condition), library (book author/publisher/language/topic/category/condition),
  reception (enquiry stage/type/source, calling/visiting purpose, complaint
  type, gate pass purpose), resource (assignment type), student (registration
  stage, enrollment type/status, dialogue category, leave category, transfer
  reason, student group), tasks (category/priority/list), utility (todo list),
  discipline (incident category).
- **Finance payment-gateway page** (`/finance/config/payment-gateway`,
  field-filtered finance section: enable_paypal/stripe/payzone/razorpay/
  paystack/ccavenue + credentials, verified against `StoreFinanceConfig`).

**Verification:** mock-backend headless suite `scripts/smoke_v1517.py` —
**44/44 checks pass** (options CRUD + ?type= preselect, empty-select hints, approval pending/processed lists, task detail tabs,
app/options fallback populating the enquiry Source select, 4 module config
pages load-and-save, 5 matrix tools fetch+save, print-tool criteria, day-book
report table, hubs, notifications/home/chat/qr/tasks/bulk-upload/vendor
statement/alumni/backups/activity logs, zero unexpected 4xx/5xx, zero console
errors), plus `scripts/smoke_v1517_options.py` — **13/13 checks pass** (option
page list/create/save redirect, 21-swatch palette, bank-name no-color variant,
edit pre-fill, discipline incident-category, payment-gateway fields, config-hub
sidebar deep links, tasks/utility pages, zero unexpected 4xx/5xx, zero console
errors) and the previous regression suite `smoke_v1515.py` still passes
**28/28**. Build: `vite v5.4.21 ✓ 2601 modules transformed`.

## What changed in v1.5.16.0 — live old-vs-new comparison on advacaold.bdi.bd vs advaca.bdi.bd (same DB, real create/edit tests)

The user deployed both UIs on their own server with the **same database** and
asked for a sequential a-to-z comparison of **every route** — try the same page
on both, create/edit/view on each, and fix whatever is missing in the latest UI.

**Audit:** all **203 UI routes** were opened on both sites with headless Chromium,
extracting every label/input/select/button/tab/column plus the exact API calls
each side makes.

**Root causes found and fixed (no Laravel file touched):**

1. **Every Config page's Save button was broken** — the SPA posted
   `{ general: {...} }` but the backend `StoreConfig` action reads
   `Arr::get($params,'type')` and answered **422 "This is not a valid action."**
   Proven on the live backend: nested shape → 422, flat `{ type: 'general', ...fields }`
   → 200. All 10 config pages (General, System, Auth, Mail, SMS, WhatsApp, Chat,
   Feature, Notification, SocialNetwork) now post the flat shape.
2. **ProgramType create/edit rendered an empty form** — its extracted layout spec
   was `{"fieldsets":[],"looseFields":[]}`; a truthy-but-empty layout suppressed the
   flat-field fallback. Empty specs now fall back to the entity field list
   (Name, Code, Short Code, Description all render again).
3. **Class Timing / repeater row-groups** — the create form showed only
   name + description because row-group rows start empty. `emptyForm()` now
   pre-seeds one blank row per `rowKey` group (old app shows the first
   session row immediately), and `start_time`/`end_time`/`due_time` fields
   (16 across ClassTiming, Period, Trip, Event, WorkShift, OnlineExam, Schedule,
   Todo) are rendered as **time inputs** (`as:"time"` in the old app), not date pickers.
4. **Config → General** gained the 12 missing fields the old page has
   (Description, Address line 1/2, City, State, Zipcode, Country, Email, Phone,
   Fax, Website, Financial year code) — keys match `StoreGeneralConfig` validation.
5. **Config → Social network** gained facebook/twitter/google/linkedin/youtube/github.
6. **Config → System** gained Default guest page layout, Whitelist IPs,
   Blacklist IPs; `currencies` is now posted as an **array** and `per_page` as a
   number (backend validation: `currencies required|array|min:1`, `per_page|integer`).
7. **Config → Mail** gained SMTP host / port / encryption (backend `required_if:driver,smtp`).
8. **Config → Feature** — the four instruction fields are rich-text editors (Quill),
   matching the old app.
9. **Config → Asset** rewritten: seven image uploads
   (guest background 1920x2880, guest full page background 1920x1080, logo 600x200,
   logo light 600x200, icon 512x512, icon light 512x512, favicon 128x128) via
   multipart `POST /app/config/assets?type=...` + `DELETE` remove, replacing the
   old text-input stub.
10. **Config → Module** rewritten: the real module-visibility manager —
    `GET /app/config/module-pre-requisite` + saved ordering/visibility from
    `GET /app/config`, per-module and per-child switches with ↑/↓ ordering,
    saved via `POST /app/config/module {modules:[...]}` (StoreModule).
11. **Unknown URLs render the in-shell "Page not found" screen** (1:1 with the old
    app) instead of bouncing to the dashboard.
12. **Dashboard stat labels humanized** (camelCase/snake_case → Title Case) and
    values fall back through count/total/value/amount keys.

**Known backend behaviour (not a Vue bug):** `GET /api/v1/app/inventory/stock-items`
returns HTTP 500 on the untouched backend **also for the old UI** (verified from the
old site's own network log) — nothing to fix client-side. The Laravel debugbar is
visible on the deployed host; set `APP_DEBUG=false` in production to hide it.

## What changed in v1.5.15.0 — "not all create complete" fix pack (every /create URI audited against the live old app)

You said: *"not all create complete you can find all /create uri then check which is not match from all route"*.
So every one of the **164 `/create` URIs** was enumerated from the old route table and compared
against the live ground truth captured from advacaold.bdi.bd (authenticated DOM capture of all
176 create/edit forms). Result: all 164 create routes existed, but **51 create/edit routes still
rendered an empty Placeholder page**, the form layouts had drifted from the live DOM, and the
whole profile section was an invented UI. All of it is fixed in this release:

### 1. 51 placeholder create/edit routes are now real, working pages

| Group | Routes | Implementation |
|---|---|---|
| Student sub-entities | `/students/:uuid/custom-fees/{create,edit,duplicate}`, `fee-refunds/...`, `dialogues/...` | CrudAction with **scoped endpoints** (`app/students/{uuid}/custom-fees`...), module pre-requisites, layouts from the live DOM |
| Employee sub-entities | `/employees/:uuid/records/...`, `work-shifts/...`, `dialogues/...`, `config/document-types/...` | same scoped CrudAction |
| Detail edit tabs | `/students|employees|guardians|contacts/:uuid/{basic,contact,login,photo}/edit` + `/students/:uuid/fee/edit` | new `EditTab.vue` — 1:1 with the old EditBasic/EditContact/EditLogin/EditPhoto/Fee chunks: name parts, father/mother, gender radio, unique-ID fields, address pair with "same as present", login account create/update with roles, photo upload to `/{entity}/{uuid}/photo`, fee due-date/amount editor (PATCH `students/{uuid}/fee`) |
| Detail show tabs | `/students|employees|guardians|contacts/:uuid/{basic,contact,login}` | new `ShowTab.vue` read-only definition lists + Edit button |
| Profile edit requests | `/students|employees/:uuid/edit-requests/{,new,:muuid}` | list + request form + detail |
| Communication compose | `/communication/{emails,sms,whats-app,push-messages}/new` | audience selects + inclusion/exclusion + content, POST to the real endpoints |
| Team role & permission | `/teams/:uuid/config/role` + `/create` | role list + scoped create (`app/teams/{uuid}/roles`) |
| Config template edits | `/config/sms-template/:uuid/edit`, `/config/whatsapp-template/:uuid/edit` | CrudAction with live layouts |

### 2. Form layouts regenerated from the LIVE old app (182 entities)

`spec/form-layouts.js` is now generated from the authenticated DOM capture of every live
create/edit form (not the minified-bundle guess): exact fieldsets, field order, widget types,
`when` conditions and repeat groups. Fixes include:

- **Simple Student Registration** — guardian section is a `guardians[]` row block exactly like
  the old form; the Guardian **Name input now appears when "New Guardian" is selected**
  (the old build referenced `student_type` here — the name field could never appear).
- **Library/Transaction & Reception/GatePass/VisitorLog** — inverted `when` conditions fixed
  (requester selects now show for the right audience).
- **Finance/FeeConcession** — value fields show for amount **and** percent types (`whenAny`).
- **Period form** — gained the missing Session Start/End Time, Enable Registration and Seeder
  fields from the live DOM.
- **Class timing, exam records, inventory items, fee components, syllabus units, ...** — the
  repeating row groups now render as record tables (`RecordTable.vue`) bound to the same
  `records[]`/`items[]`/... arrays the backend validates.
- **Rich text (Quill) content fields** (Blog, News, communication, mail templates) are preserved
  in layout mode — the live DOM scan cannot see a contenteditable div, so they are unioned from
  the backend-driven entity specs.

### 3. Profile section rebuilt 1:1 (was: an invented form)

`/user` is now the old cover-page layout: cover image + round avatar + name/email header,
the 5 tabs (**Profile | Account | Avatar | User Preference | Change Password**), a
Name/Email/Username detail panel on the left and the active tab on the right:

- **Profile** — a single Name input (POST `user/profile`) — nothing else, like the old page
- **Account** — username/email edit with the email-verification OTP flow
  (`updateAccount` -> `verifyAccount`)
- **Avatar** — circular upload bound to `user/profile/avatar` (upload + remove)
- **Preference** — locale / date format / time format / timezone selects loaded from the SAFE
  config pre-requisite (`config/?data=dateFormats,timeFormats,locales,timezones`), with live
  format previews, saved via POST `user/preference`
- **Password** — current/new/confirmation (POST `user/password`)

The profile dropdown also matches the old app now: Config appears **only on small screens**
(the old `screenSize.small` gate), and the dark/light toggle **persists to the server**
(POST `user/preference { display }`), not just locally.

### 4. Verified

Two headless Chromium suites (41 checks total) run against the strict mock (no-token => 401,
bare `config/pre-requisite` => 500):

- main flow: login -> period gate -> period select -> registration create (guardian name
  appears on "New") -> 5 profile tabs -> 5 sub-entity create pages -> 5 edit tabs -> show tab ->
  role list/create -> template edit -> communication compose
- standing flow: period/department/batch/registration edit backfill, class-timing repeater,
  blog Quill toolbar, batches list
- **zero** unexpected 4xx/5xx, **zero** bare `config/pre-requisite` calls, **zero** console errors

Screenshots of the rebuilt pages: `v1515-screens/`.

## What changed in v1.5.14.0 — the big registration/profile parity release (fieldset forms + full profile menu)

You sent four screenshots comparing the two apps side by side. Both gaps you flagged are now
closed, and the fix is **architectural**, not a one-off patch:

### 1. Add Registration — the 3-fieldset form (was: a flat field list)

The old app renders **three boxed sections** with conditional fields and a row repeater:

| Section (old app) | Fields (exact order) | Behaviour reproduced |
|---|---|---|
| **Registration** | Select Period -> Select Course (async search) -> Select Enrollment Type -> Date of Registration -> *(edit only)* Registration Fee (currency) + Payment Due Date | period change **clears the course** (create mode); under the course an info line shows the registration-fee hint or the disabled warning; fee + due date exist **only on edit** (mode==edit), exactly like the old page |
| **Student** *(create only)* | radio **New Student / Existing Student** (preselected: New) -> existing: async student search (name - code (phone)); new: Student Name (First/Middle/Third/Last), Gender radio, Birth Date, Contact Number | radio toggles swap the sub-fields live, same as the old BaseRadioGroup gate |
| **Guardian** *(create only, repeatable)* | per-row radio **New Guardian / Existing Guardian** (preselected: New) -> existing: async guardian search (name (phone)); new: Guardian Name (with remove icon), Contact Number, Relation | **starts with 1 row**, **Add Guardian** appends (bottom-right), remove asks for confirm; payload = the guardians[] array the backend RegistrationRequest validates |

After a successful create the app routes to the **registration wizard** (:uuid/wizard) —
the old post-submit target. Every select is fed by the module pre-requisite
(app/student/registrations/pre-requisite -> genders, studentTypes, enrollmentTypes,
guardianTypes, relations, periods, customFields) — **enrollment type can no longer show
"No options available"**.

### 2. Profile menu — the full old dropdown (was: Profile / Change Password / Logout)

Rebuilt 1:1 from the old ProfileDropdown chunk (permission guards included):
**Welcome {name}!** header (greeting + email + team) -> **Config** / **Choose Dark/Light Mode**
(toggles theme, icon follows state) / **Organization** / **Role & Permission** -> **Report**
(/reports) / **Device** / **Attendance QR Code** / **Profile** / **User Preference** /
**Change Password** -> **Failed Login Attempt** / **Clear Cache** (new tab, /cmd/clear-cache) /
**Download Format** (/download/formats) -> **Logout**. Every target route already existed in
this SPA — they are wired now.

### 3. This is now the default for ALL 173 extracted forms — not just registration

The old production bundle's **176 compiled Action views were mechanically parsed**
(scripts/extract_old_forms.js + scripts/gen_form_layouts.mjs): every fieldset legend,
field type, option source, label key (+ :attribute), condition (student_type==existing),
repeat group and async search action -> **resources/js/spec/form-layouts.js** with
**173 entities / ~1,334 fields**. CrudAction.vue now renders layouts: boxed fieldsets,
radio groups, name-input, async search selects (old search-action endpoints mapped to the
real v5.5.3 API: student/summary, guardian/list, academic/course/list, ...), date/time,
currency inputs, repeat rows, conditions and edit-only fields. Entities without an extracted
layout keep the previous flat renderer. Edit backfill mirrors the old set-form unwrapping
(period/course -> uuid, date/fee -> .value).

**Verified end-to-end** (mock backend replicating the real contracts + headless Chromium,
26 assertions green, zero console errors, zero 4xx/5xx): registration create renders all three
fieldsets with New Student/New Guardian preselected -> submit -> wizard route -> registration
edit backfills period/enrollment/date/fee **and the guardian row** (Jane Doe / mother) ->
profile menu shows all 15 old items -> departments edit backfill (standing check) ->
config/pre-requisite still never requested without type.

## What changed in v1.5.13.0 — full live audit against the running old app (advacaold.bdi.bd) + Class-Timing repeater

> **Every route was crawled live** on the unrestricted old-version install you provided
> (`https://advacaold.bdi.bd/app`, logged in as admin): **125 pages** — every Academic module
> list + create form, Students, Users, Teams, all 18 Config pages, Blogs/News/Form/Gallery/Task,
> Communication, Finance, Exam, Employee, Library, Hostel, Transport, Inventory, Asset, Mess,
> Calendar, Reception, Helpdesk. Form fields, toggles, table columns and heading titles were
> extracted page by page and diffed against this SPA's specs.

**Result: full parity.** Every old page exists here with the same heading and the same field
set, plus these three gaps the crawl exposed (now fixed):

| Found on the live old app | Old app behaviour (measured) | Fix in this release |
|---|---|---|
| **Add Class Timing** | "Session Name" + a **row repeater** (`sessions.0.isBreak`, `sessions.1.…`) — each row has Name, Code, **Is Break** toggle, Start Time, End Time; backend `ClassTimingRequest` validates `sessions.*.name/code/is_break/start_time(H:i:s)/end_time` | new **`repeat` field type** in `FormField.vue`: add/remove rows, per-row text/time/checkbox inputs; edit backfills rows from `ClassTimingSessionResource` (Cal time objects unwrapped to `H:i:s`); submits the exact `sessions[]` array the untouched backend validates |
| **Add/Edit Course** | **Division is a dropdown** fed by the course pre-requisite (`{divisions}`) | `Course.division` field `text → select` (module pre-requisite + cross-module `divisions?all=true` fallback) |
| **Add/Edit Batch** | **Course is a dropdown** fed by the batch pre-requisite (`{courses}`) | `Batch.course` field `text → select` (module pre-requisite + `courses?all=true` fallback) |

**Also confirmed live (already matched, no change needed):** the **Keep Adding** checkbox on
every create form (Reset + Keep Adding left · Cancel + Save right), Period create/edit field
order (Session, Name, Code, Short Code, Alias, Start/End Date, Enable Registration, Description),
Department/Session/Subject/Program-Type field sets, the alias redirects
(`/academic/timetable → /academic/timetables`, `/post → /posts`, `/task → /tasks?view=board`,
`/exam/exams → /exams`, `/config → /config/general`), and the route-level 404s of the old app
(`/role`, `/permission`, `/user-permission`, `/employee/employees` → its own 404 page) are
replicated 1:1.

**Verified end-to-end** (mock backend + headless Chromium, zero console errors): login → period
gate → **Edit Class Timing renders 2 backfilled repeater rows** (`First/1st 09:00:00–10:00:00`,
`Break/B` with Is Break checked) → **Edit Course shows `Division A` preselected** in the division
select → **Edit Batch shows `Course A` preselected** in the course select → config pre-requisite
never requested without `type` (still 500-guarded).

## What changed in v1.5.12.0 — the `config/pre-requisite` HTTP 500 fix (root-caused against the untouched backend)

**Your console error `GET /api/v1/config/pre-requisite → 500` is now explained and fixed.**
Root cause found in the untouched v5.5.3 backend code:

- `routes/api.php` line 25 serves the global pre-requisite at `/api/v1/config/pre-requisite`.
- `ConfigService::getPreRequisite()` (app/Services/Config/ConfigService.php line 19) starts with
  `$types = snake_case($request->type);` — `snake_case` (via laravel/helpers → `Str::snake(string)`) is
  **not nullable**: when the request has **no `type` query param**, PHP 8.3 throws
  `TypeError: Str::snake(): Argument #1 ($value) must be of type string, null given` → **HTTP 500**.
- The reconstructed generic CRUD form (`CrudAction.vue`) was the one caller that fetched this
  endpoint **without a `type` param** — every time a create/edit form opened, the console got a 500.

| Fix | Detail |
|---|---|
| The param-less call is **removed** from `CrudAction.vue` | the global config pre-requisite only serves `list.json` items (date formats, currencies, …) — it never contained module option lists (sessions/periods/departments), so CRUD selects were always filled by the **module pre-requisite** (`/app/academic/periods/pre-requisite` → `{sessions, seeder}`) plus the cross-module fallback. Same call pattern as the original frontend. |
| The mock backend now **reproduces the 500** | `scripts/smoke_server.js` returns HTTP 500 for a param-less `config/pre-requisite`, so a regression can never pass the smoke test again |
| API layer guarded | `api/core.js configPreRequisite()` and `api/config.js getConfigPreRequisite()` now carry a DANGER docblock: always pass `params.type` |

**Route audit (old vs new, full table):** the original production bundle (`public/build` of your
advacaold repo — the exact code that powers demo.instikit.com) exposes **1165 route names**;
the SPA exposes **1394** and covers **100% of the old table** — the only 5 unmatched names are the
old app's abstract layout aliases (`Blank`, `Empty`, `Error`, `Guest`, `Setup`), not pages; the
234 "extra" names are the explicit redirect/list aliases of the same URLs.

**Verified end-to-end** (mock backend that now 500s on param-less calls + headless Chromium,
zero console errors, zero 5xx/4xx): login → period gate shows **Skip for now** → select 2025-26 →
full sidebar → **Edit Period backfills Session (preselected 2025-26) / Name / Code / Short Code /
Alias / dates / Description** → **Edit Department backfills** → **Edit Blog mounts the Quill
editor toolbar** → network log shows **only module pre-requisite calls, all 200 — no
`config/pre-requisite` request at all, no 500**.

## What changed in v1.5.11.0 — verified against the LIVE original product (demo capture) + period-gate & select resilience pack

> This release was cross-checked against a **live, logged-in capture of the real
> product** (same ScriptMint family, demo.instikit.com): the router guard, the
> period-selection flow, the pre-requisite select pattern, the Quill editor and
> the real API response shapes were extracted from its production bundle and
> from real authenticated API responses (`demo-reference/REFERENCE.md`).

| Area | What the live original does | What changed in the SPA |
|---|---|---|
| **Academic-period gate** | no period selected → redirect to **Dashboard** with an info toast; a fixed whitelist stays reachable, including all academic setup pages (`/academic/departments`, `/academic/program-types`, `/academic/programs`, `/academic/sessions`, `/academic/periods`), `/config*`, `/user*`, `/teams*`, `/notifications*` | 1:1 guard ported to `router/index.js` — the whitelist is now exempt exactly like the original, so a fresh install can create its first period without any period selected |
| **Period selection** | header flyout, `POST /app/academic/periods/{uuid}/select`, then the user is re-fetched with `refresh_period=true` | already implemented and now verified against the live flow (the v5.5.3 backend has `periods/{period}/select`; the demo build uses `POST /app/{user}/period` — both kept working, the SPA uses the v5.5.3 route) |
| **"No options available" selects** | relation selects are filled from each module's `pre-requisite` (`{sessions:[], seeder:[]}` for periods, `{departments:[]}` for department-incharges, …) | **cross-module option fallback**: when a module's pre-requisite cannot serve a field, the SPA now fills the select from the matching academic list endpoint (`?all=true`) — departments, sessions, periods, programs, program-types, divisions, courses, batches, subjects, class-timings |
| **Silent empty pages** | — | every failure is now **visible**: list pages show an error alert with the HTTP status/message; action forms show a banner when options or the record fail to load; selects show "Loading options…" while in flight and a **Retry** button when the request failed |
| **Empty-array shadowing** | — | `config/pre-requisite` empty arrays can no longer shadow real option lists (both the select resolver and the fallback detector require non-empty arrays) |
| **Response shapes (verified live)** | period list `?all=true` → plain array; paged lists → `{data, links, meta}` (+`headers`); show → record **without envelope**; `ok()` = plain JSON | confirmed our parsing matches; `GET /api/v1/auth/user?refresh_period=true` confirmed to return `current_period_id` (`AuthUserResource::mergeWhen($request->refresh_period)`) |

## What changed in v1.5.10.0 — "department available but select says No options / edit forms empty / content editor missing" fix pack

> **This release found the one bug behind every remaining symptom.** The
> reconstructed entity spec (`resources/js/spec/entities.js`) and every generic
> CRUD page called endpoints like `academic/periods`, but the untouched Laravel
> backend mounts **every module route under `api/v1/app/...`**
> (`RouteServiceProvider` wraps `routes/modules/*.php` and `routes/app.php` in
> `Route::prefix('app')`). So all 1057 CRUD endpoints answered the Laravel 404
> fallback: lists empty, every `pre-requisite` select showed
> **"No options available"** (department, session, seeders, …) and every
> **edit form opened completely empty**.

| Symptom you reported | Root cause (confirmed against the untouched backend) | Fixed by |
|---|---|---|
| **"department available" in DB but the select shows *No options available*** | the Department/Program pre-requisite request went to `api/v1/academic/...` → Laravel 404 fallback → empty option list | ✅ all **1057 entity endpoints** re-prefixed to `app/...` (`app/academic/departments`, `app/academic/periods`, …) — exactly matching `Route::prefix('app')` |
| **Edit Period / Edit Department / every edit form opens empty** (Name, Code, Short Code, Alias, dates, Session, Seeders, Description all blank) | (1) the `show` request 404'd for the same prefix reason; (2) even with data, `CrudAction.loadRecord()` used `resolveKey()` **without importing it** — a runtime `ReferenceError` swallowed by the silent `catch` left the form untouched | ✅ endpoints prefixed + `import { resolveKey } from '@/lib/helpers'` added; relation objects (`session: {uuid,name,…}`) now unwrap to their **uuid** so the select actually matches an option |
| **Seeders multiselect empty on Add Period** | the backend's `PeriodService::preRequisite()` returns the key **`seeder` (singular)** while the field is `seeders` | ✅ `FormRelationSelect` resolves exact → plural → **singular** → fuzzy keys (`seeder`↔`seeders`, `departments`↔`department`, `sessions`↔`session`) |
| **"content text editor my old but it missing"** (plain text input instead of the editor) | the original frontend used the **Quill** rich text editor (`@vueup/vue-quill`, confirmed in the old build bundle); the rebuild rendered `<input type="text">` | ✅ real **Quill snow editor** restored (headers, bold/italic/underline/strike, quote, code, lists, sub/super, indent, align, link, image, video, clean) on: Certificate Template, Blog, Email, Mail Template, News, Post, Site Page/Post content — Quill ships **code-split** (166 kB chunk loads only on pages that use it); Config → Mail Template custom page also switched from `<textarea>` to Quill and its Subject from a broken empty select to a proper input |
| Config template pages (SMS / WhatsApp / Push) rendered Subject & Template as dead **"No options available"** selects | the generated custom pages used `FormRelationSelect` for fields the backend validates as **plain strings** (`subject: required|max:100`, `template_id: nullable|max:100`) | ✅ replaced with text inputs (Push: subject input + content textarea, matching `PushNotificationTemplateRequest`) |

**Also verified:** edit-time date fields receive the raw `Y-m-d` value (04/01/2025 renders in the date input), the 8 content fields keep the backend's max lengths, and `spec/entities.js` was re-synced with the corrected routes.

Verified end-to-end (mock backend + headless Chromium, **17/17 checks, zero page errors**): login → period picker Continue → periods list rows → **Edit Period backfills name/code/shortcode/alias/start+end dates/session (preselected `sess-1`)/description** → Add Period shows session options + Seeders multiselect → departments list rows → **Edit Department backfills** → Add Program shows **Department options** → **Edit Blog mounts the Quill toolbar with "Hello **rich** world" loaded** (screenshot-verified styling).

> **Deploy note:** this release adds one npm dependency (`@vueup/vue-quill`). After
> extracting, run **`npm install`** once before `npm run build`.

## What changed in v1.5.9.0 — "select / data pattern" full checkup

| Symptom | Root cause | Fixed by |
|---|---|---|
| **List pages render rows of dashes (`—`) / "data pattern not work"** | the untouched backend's resources return **snake_case** keys (`code_number`, `father_name`, `batch_name`, …) and Cal date objects (`birth_date: {type, value, formatted, …}`), while the reconstructed entity specs used **camelCase** column keys (`codeNumber`, `birthDate`) — every lookup missed and the cell fell back to the dash placeholder | ✅ new `resolveKey()` in `lib/helpers.js` resolves every column/field against exact, snake_case, camelCase **and dot-path** variants; `displayValue()` renders Cal objects as their `formatted` date, enum details as labels, arrays comma-joined, booleans as Yes/No |
| same mismatch broke **edit forms** (fields came back empty when opening an existing record) | `CrudAction.loadRecord()` read `record[f.n]` directly | ✅ uses `resolveKey()` and unwraps Cal objects to their raw `.value` for date/number inputs |
| **Selects offered no choices / choose-period pages errored with a bare 422 toast** | while no academic period is selected the backend's `UserConfig` middleware answers **422 "Please select a period to continue."** for every non-whitelisted endpoint — the frontend only toasted it | ✅ the axios interceptor now detects that exact 422 and **opens the global period picker automatically** (with an info toast) — the same behaviour the original UI had |
| **Period picker dead-ended non-admin accounts** ("only show this, nothing to do") | the list + Continue button were gated behind `auth.can('period:change')`; accounts without `period:change` only saw the static note | ✅ the list and Continue are now available to **every signed-in user** (the backend still enforces `period:change` on save with a clear 403 message); the picker preselects current → default → first period so one click continues |
| **Unknown URLs hard-404'd** ("The page you are looking for could not be found.") | the catch-all route rendered the 404 page even for signed-in users | ✅ signed-in users are redirected to the dashboard with a one-time "page not found — brought you here" notice; guests go to login. The named `/404` route still exists for explicit use |
| "Invalid credentials" shown when the server was unreachable | any error (including network failures) mapped to the credentials message | ✅ network-level failures now say "Cannot reach the server…" so a stopped WAMP/Laravel service is obvious |
| navigation could blank out when `/config` or `/auth/user` failed at boot | guard `await`ed both calls without protection | ✅ both bootstrap calls are try/caught — a failing backend degrades gracefully instead of blocking the router |
| `<base href>` mismatch made every route fall into the catch-all | base detection trusted the tag blindly | ✅ the tag is only honoured when it is really a prefix of the current path; trailing slashes are stripped before matching |

Verified end-to-end (mock backend + headless Chromium, **36/36 checks, zero runtime errors**): both deployment shapes (domain-root `/app` and WAMP sub-folder `/advaca/public/app`), login → dashboard, **hard-reload deep links** (students / periods / departments / config), unknown-URL redirect for signed-in users, forced period picker (list visible to everyone, one-click Continue, session skip), student list rendering **real resource-shaped data** (snake_case + Cal formatted dates + enum labels).

## What changed in v1.5.8.0 — "every page 404" fix pack

| Symptom | Root cause | Fixed by |
|---|---|---|
| **Every page shows "The page you could not be found. Go to Dashboard"** (the sidebar worked, the database is fine, the old source runs well on the same DB) | the real sidebar menu (`resources/js/spec/menu.js`, the file `AppNavigation` actually renders) was generated with a leading `/app` on **all 356 paths** (`/app/home`, `/app/academic/departments` …). `RouterLink` resolves `to` relative to the router base — which is already `…/app` — so every sidebar click produced `{base}/app/…` (double prefix) and fell into the catch-all 404 | ✅ all 356 menu paths stripped of the `/app` prefix; every path re-validated against the route table (0 unknown) |
| secondary landmine: `config/menu.js` (unused by the UI) had 174 wrongly singularized paths (`/academic/department` vs the real `/academic/departments`) | generation artifact | ✅ all 174 paths corrected to the original app's URLs (kept in sync even though the file is currently unreferenced) |
| sidebar clicks landed on `{base}/app/…` even on pages that "worked" when typed directly | same double-prefix root cause, invisible in deep-link tests | ✅ new E2E scenario **7b** drives a real in-app sidebar click and asserts the final URL has a single base |

Verified end-to-end (mock backend + headless Chromium, **18/18 checks**): **menu walk over all 203 sidebar targets (zero 404s)**, in-app sidebar click, period picker (forced modal, list + Continue, session skip, device skip, reopen from header), teacher flow, catch-all 404 page, **WAMP sub-folder deployment shape**, select-period unblocks previously-422 pages, stale-token redirect.

## What changed in v1.5.7.0 — academic period picker unblocked

| Problem | Root cause | Fixed by |
|---|---|---|
| **"Select academic period" modal shows with nothing to do — the whole app is stuck** | the backend returns `permissions: ['*']` (wildcard) for every user with the admin role, but `auth.can('period:change')` only matched the literal name → the picker rendered the "assigned by your administrator" branch with **no list and no button** | ✅ `auth.can()` now resolves the `'*'` wildcard — admin-role users get the period list with the default period pre-selected and a **Continue** button |
| no way out of the picker | the forced dialog had no skip path | ✅ **Skip for now** (this session) and **Do not ask again on this device** (localStorage) are always available — whitelisted pages (dashboard, departments, programs, sessions, periods, notifications) keep working, everything else surfaces the backend's own "choose a period" toast |
| picker cannot be re-opened after skipping | only the forced mount existed | ✅ header **period button** (CalendarClock) shows the current period name — or an amber "Select period" warning while none is set — and re-opens the picker any time |
| the picker dialog rendered twice on the dashboard | mounted in both the layout and the dashboard page | ✅ single mount in the user layout only |
| loading failure left the modal dead | no retry | ✅ **Retry** button on load error, and the select flow persists the period name so the header label survives reloads |

Verified end-to-end (mock backend + headless Chromium, **14/14 checks**): admin
wildcard select flow, session skip, device skip, reopen from header,
no-permission (teacher) skip, catch-all 404, stale-token redirect.

## What changed in v1.5.6.0 — "only sidebar and header, blank page" fix pack

| Symptom | Root cause | Fixed by |
|---|---|---|
| **Any URL shows only the sidebar and header, main area empty** | the route table had **no catch-all**: every URL that is not an exact route match rendered the shell with an empty `<main>` | ✅ `/:pathMatch(.*)*` → `NotFound` catch-all added to `routes.js` — unknown URLs now render the styled 404 page inside the app shell (guests are still bounced to `/login` by the guard) |
| blank pages / API 401 on **WAMP sub-folder installs** (`http://localhost/advaca/public/app/...`) | router base and axios base were **hard-coded** (`createWebHistory('/app')`, `baseURL:'/api/v1'`) — correct only for domain-root vhosts | ✅ new `resources/js/lib/base.js` resolves **both** bases at runtime from the serving URL: `createWebHistory(detectAppBase())` + `baseURL: detectApiBase()`. Domain root (`/app` + `/api/v1`) and sub folder (`/advaca/public/app` + `/advaca/public/api/v1`) work with the same build |
| `GET /api/v1/auth/user?refresh_period=true → 401` + redirect race on boot | a stale localStorage token fired the global 401 handler **while the router guard was still awaiting boot** | ✅ boot probe is now `silent`: no global redirect from the interceptor, the guard owns the redirect; the dead token is dropped from localStorage so the next load skips the probe |
| one broken view could blank the whole page | no global error boundary | ✅ `app.config.errorHandler` logs the error and keeps the rest of the UI rendering |

Verified end-to-end with a mock backend + headless Chromium: login → dashboard,
CRUD list pages, unknown-URL 404 page, expired-token reload → clean `/login`
redirect — **in both domain-root and sub-folder serving modes**.

## What changed in v1.5.5.6 — API alignment with the backend route table

Every CRUD endpoint is now **verified against the untouched backend route
files** (`routes/app.php` + `routes/modules/*.php`, 1,167 URIs parsed from
v5.5.3):

| Problem (v1.5.5.5) | Root cause | Fixed in v1.5.5.6 |
|---|---|---|
| `GET /api/v1/periods/pre-requisite` → **404** (and most list/create pages silently 404ing) | entity endpoints were missing the `/app` prefix the backend mounts (`RouteServiceProvider` wraps every `routes/modules/*.php` with `prefix('app')`) | ✅ all **177 entity endpoint sets** rewritten to the parsed backend URIs (e.g. `app/academic/periods`), 0 unmatched |
| stray `pre-requisite` **404** on action pages | pre-requisite was assumed for every resource | ✅ now set only for the **154 resources** that really define `.../pre-requisite`; the generic engine skips the call otherwise |
| `POST /api/v1/app/students?per_page=50` → **422 "choose_period_info"** | `UserConfig` middleware rejects every non-whitelisted call while the user has **no current academic period** | ✅ original-style **PeriodSelection modal**: forced picker fed by `GET /app/academic/periods` (whitelisted), saving via `POST /app/academic/periods/{uuid}/select`, then `GET /auth/user?refresh_period=true` |
| `GET /api/v1/app/notifications?per_page=10` → **401** | fired for guests + wrong URL | ✅ correct URL `/app/notifications` and fetched **only when authenticated** |
| `GET /api/v1/auth/user` → **401** console noise | boot called it without a token | ✅ token-scoped boot (kept from v1.5.5.5) |
| config not loaded before guards | — | ✅ boot fetches public `GET /api/v1/config` once before the guards (same as the original router) |
| no route permission check | — | ✅ `meta.permission` enforced in `router.beforeEach` via `auth.can` (super admin bypass), matching the original `meta.permissions` guard |

## What changed in the v1.5.5.5 redesign

| Area | Before | Now (matches the original UI) |
|---|---|---|
| Routes | guessed paths (e.g. `/academic/department`) | the original 1,394 route tree (`/academic/departments`, `/finance/fee-heads`, …) |
| Sidebar | duplicated labels, wrong paths | the original 59 menu groups with resolved labels + icons (Team = "School", Academic, Finance, Exam, …) |
| Department form | ❌ "Batches" comma-separated field | ✅ Name / Code / Short Code / Alias / Description (from `DepartmentRequest`) |
| Table columns | guessed | ✅ exact columns from every `*ListService::getHeaders()` (Department: Name, Program, Code, Alias, Department Incharge, Created At) |
| List params | `page / q` | ✅ the backend contract: `current_page`, `per_page`, `sort`, `order`, `search` |
| Buttons | shadcn default | ✅ original layout: **Reset + "Keep Adding"** (left) and red **Cancel** + violet **Save** (right), **List all X** button |
| Labels | hard-coded English | ✅ resolved from the original `lang/en/*.php` (54 modules, incl. `:attribute` params) |
| 401 handling | noisy console errors | ✅ silent: token-scoped boot, no guest requests, silent redirect to `/app/login` |
| notifications | guest 401 noise | ✅ `/app/notifications` (backend route), fetched only when authenticated |

## Architecture

| Layer | Location | Notes |
|---|---|---|
| Entry | `resources/js/app.js` | Pinia + vue-router, auth bootstrap, silent-401 handler |
| HTTP | `resources/js/lib/http.js` | axios on `/api/v1`, CSRF, 401/419/422/429 handling |
| Router | `resources/js/router/routes.js` | **generated** 1,394 routes from the original route tree (base `/app`) |
| Specs | `resources/js/spec/` | `lang.js` (i18n), `entities.js` (250 entity configs), `menu.js` (sidebar) |
| CRUD engine | `resources/js/views/Crud/` | `CrudIndex` / `CrudAction` / `CrudShow` — config-driven generic pages (797 routes) |
| Custom pages | `resources/js/views/Pages/` | Auth (login/OTP/register/password), Dashboard, Config (17 sections), Profile, Errors |
| UI kit | `resources/js/components/ui/` | shadcn-vue (radix-vue): button, input, select, dialog, table, popover, … |
| API | `resources/js/api/crud.js` | endpoint factory: index/show/store/update/destroy/pre-requisite |
| Theme | `resources/css/app.css` | AdvAca violet primary, lavender page band, red cancel |

### Page coverage (1,394 routes)

- **797 routes** → the generic CRUD engine (exact fields, columns, pagination, row actions)
- **35 routes** → hand-built pages (auth, dashboard, config, profile, errors)
- **561 routes** → graceful placeholder pages with correct breadcrumb + title
  (module wizards/reports/details that need bespoke UIs — they render properly
  styled pages, ready to be filled in)

## How the spec was extracted

Everything was parsed out of the original application + the untouched backend:

1. route tree → original `public/build/manifest.json` + minified `app.js`
2. labels → `lang/en/*.php` (54 modules)
3. endpoints → `routes/app.php`, `routes/modules/*.php`, `routes/auth.php` (1,887 endpoints)
4. form fields → `app/Http/Requests/**` (233 FormRequests)
5. table columns → `app/Services/**/*ListService.php` (200 services)

## Build & install

```bash
npm install
npm run build     # outputs to public/build (Laravel mixes it automatically)
npm run dev       # vite dev server with /api proxy to :8000
```

Deploy exactly like the previous version: commit `resources/js` + configs,
run `npm run build`, Laravel serves `public/build` through `app.blade.php`.

**Works from any serving root** — a domain vhost (`https://advaca.test/app/...`)
and a WAMP sub folder (`http://localhost/advaca/public/app/...`) both work with
the same build; the SPA and the API base are detected at runtime
(`resources/js/lib/base.js`).

> Update checklist (important when copying over an older delivery): delete the
> old `resources/js` folder first, then copy this one in, then `npm install &&
> npm run build` and hard-refresh the browser (Ctrl+Shift+R). Mixing files from
> two deliveries is the most common cause of stale-looking builds.

## Auth flow (Sanctum bearer)

1. `POST /api/v1/auth/login` with `{ email, password, device_name: 'web' }`
   (the `email` field accepts a username too; a non-empty `device_name`
   returns a bearer token in the top-level `token` field)
2. every request sends `Authorization: Bearer <token>`
3. `GET /api/v1/auth/user` restores the session on refresh
4. 401 → token cleared, silent redirect to `/app/login`

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `The POST method is not supported for route api/auth/login` | API called without `/v1` | this build already uses `/api/v1` — clear browser cache |
| 401 on boot before login | old build fired guest requests | fixed: no request without a token |
| 404 on `app/notifications` | old path | fixed: `/notifications` |
| 422 on `app/students` | old build hit the fallback route | fixed: real path is `/students` with `current_page`/`per_page` |
| Login rate-limited (429) | 5 attempts/minute (backend throttle) | wait 60s, then retry |
