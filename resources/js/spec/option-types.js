// Option-record registry (v1.5.17.0) — the backend stores dozens of "pick
// list" values as Option rows (App\Models\Option) keyed by App\Enums\OptionType.
// Every create/edit select whose option list is empty until the admin creates
// those entries is mapped here so the generic CRUD engine can:
//   1. fall back to `GET app/options?type=<option_type>&all=1` when the module
//      pre-requisite payload doesn't carry the key (or carries it empty),
//   2. show a "create entries first" hint with a direct link to the Options
//      page (?type=<option_type> preselects the type filter / create form).
//
// Ground truth: repo-advaca app/Enums/OptionType.php + every preRequisite()
// that does Option::query()->whereType(OptionType::X->value).

// Full OptionType enum (label, value, group) — used by the Options create/edit
// form's Type select and the Options list type filter.
export const OPTION_TYPES = [
  { label: 'Todo List', value: 'todo_list', group: 'Utility' },
  { label: 'Member Caste', value: 'member_caste', group: 'Contact' },
  { label: 'Member Category', value: 'member_category', group: 'Contact' },
  { label: 'Religion', value: 'religion', group: 'Contact' },
  { label: 'Document Type', value: 'document_type', group: 'Contact' },
  { label: 'Qualification Level', value: 'qualification_level', group: 'Employee' },
  { label: 'Registration Stage', value: 'registration_stage', group: 'Student' },
  { label: 'Student Attendance Type', value: 'student_attendance_type', group: 'Student' },
  { label: 'Student Enrollment Type', value: 'student_enrollment_type', group: 'Student' },
  { label: 'Student Enrollment Status', value: 'student_enrollment_status', group: 'Student' },
  { label: 'Student Dialogue Category', value: 'student_dialogue_category', group: 'Student' },
  { label: 'Student Document Type', value: 'student_document_type', group: 'Student' },
  { label: 'Student Transfer Reason', value: 'student_transfer_reason', group: 'Student' },
  { label: 'Student Leave Category', value: 'student_leave_category', group: 'Student' },
  { label: 'Student Group', value: 'student_group', group: 'Student' },
  { label: 'Employee Dialogue Category', value: 'employee_dialogue_category', group: 'Employee' },
  { label: 'Employee Document Type', value: 'employee_document_type', group: 'Employee' },
  { label: 'Employment Status', value: 'employment_status', group: 'Employee' },
  { label: 'Employment Type', value: 'employment_type', group: 'Employee' },
  { label: 'Employee Group', value: 'employee_group', group: 'Employee' },
  { label: 'Bank Name', value: 'bank_name', group: 'Finance' },
  { label: 'Card Provider', value: 'card_provider', group: 'Finance' },
  { label: 'Vehicle Type', value: 'vehicle_type', group: 'Transport' },
  { label: 'Vehicle Document Type', value: 'vehicle_document_type', group: 'Transport' },
  { label: 'Vehicle Trip Purpose', value: 'vehicle_trip_purpose', group: 'Transport' },
  { label: 'Vehicle Case Type', value: 'vehicle_case_type', group: 'Transport' },
  { label: 'Vehicle Expense Type', value: 'vehicle_expense_type', group: 'Transport' },
  { label: 'Book Author', value: 'book_author', group: 'Library' },
  { label: 'Book Language', value: 'book_language', group: 'Library' },
  { label: 'Book Publisher', value: 'book_publisher', group: 'Library' },
  { label: 'Book Topic', value: 'book_topic', group: 'Library' },
  { label: 'Book Condition', value: 'book_condition', group: 'Library' },
  { label: 'Book Category', value: 'book_category', group: 'Library' },
  { label: 'Calling Purpose', value: 'calling_purpose', group: 'Reception' },
  { label: 'Visiting Purpose', value: 'visiting_purpose', group: 'Reception' },
  { label: 'Gate Pass Purpose', value: 'gate_pass_purpose', group: 'Reception' },
  { label: 'Enquiry Stage', value: 'enquiry_stage', group: 'Reception' },
  { label: 'Enquiry Type', value: 'enquiry_type', group: 'Reception' },
  { label: 'Enquiry Source', value: 'enquiry_source', group: 'Reception' },
  { label: 'Complaint Type', value: 'complaint_type', group: 'Reception' },
  { label: 'Subject Type', value: 'subject_type', group: 'Academic' },
  { label: 'Event Type', value: 'event_type', group: 'Calendar' },
  { label: 'Assignment Type', value: 'assignment_type', group: 'Resource' },
  { label: 'Announcement Type', value: 'announcement_type', group: 'Communication' },
  { label: 'Fee Concession Type', value: 'fee_concession_type', group: 'Finance' },
  { label: 'Trip Type', value: 'trip_type', group: 'Activity' },
  { label: 'Incident Category', value: 'incident_category', group: 'Discipline' },
  { label: 'Blog Category', value: 'blog_category', group: 'Blog' },
  { label: 'News Category', value: 'news_category', group: 'News' },
  { label: 'Transaction Category', value: 'transaction_category', group: 'Finance' },
  { label: 'Approval Request Priority', value: 'approval_request_priority', group: 'Approval' },
  { label: 'Approval Request Group', value: 'approval_request_group', group: 'Approval' },
  { label: 'Approval Request Nature', value: 'approval_request_nature', group: 'Approval' },
  { label: 'Unit', value: 'unit', group: 'Inventory' },
  { label: 'Stock Item Condition', value: 'stock_item_condition', group: 'Inventory' },
  { label: 'Task Category', value: 'task_category', group: 'Task' },
  { label: 'Task Priority', value: 'task_priority', group: 'Task' },
  { label: 'Task List', value: 'task_list', group: 'Task' },
  { label: 'FAQ Category', value: 'faq_category', group: 'Helpdesk' },
  { label: 'Ticket Category', value: 'ticket_category', group: 'Helpdesk' },
  { label: 'Ticket Priority', value: 'ticket_priority', group: 'Helpdesk' },
  { label: 'Ticket List', value: 'ticket_list', group: 'Helpdesk' },
]

// optionsKey -> OptionType value. Keys NOT listed here are either enum lists
// (genders, blood groups...) served by the module pre-requisite itself or
// entity lists covered by FALLBACK_LISTS in CrudAction.
export const OPTION_TYPE_BY_KEY = {
  sources: 'enquiry_source',
  stages: 'enquiry_stage',
  castes: 'member_caste',
  levels: 'qualification_level',
  employmentTypes: 'employment_type',
  units: 'unit',
  feeConcessionTypes: 'fee_concession_type',
  religions: 'religion',
  authors: 'book_author',
  languages: 'book_language',
  publishers: 'book_publisher',
  topics: 'book_topic',
  conditions: 'book_condition',
  // collision keys resolved per entity in OPTION_TYPE_BY_ENTITY below
  types: null,
  categories: null,
  purposes: null,
  groups: null,
  natures: null,
  priorities: null,
}

// "types" / "categories" / "purposes" mean different OptionTypes per entity —
// resolved by the exact layout key (spec/form-layouts.js) or entity key.
export const OPTION_TYPE_BY_ENTITY = {
  // ENQUIRY_TYPE
  'Reception.Enquiry': { types: 'enquiry_type' },
  // SUBJECT_TYPE
  'Academic.Subject': { types: 'subject_type' },
  // EVENT_TYPE
  'Calendar.Event': { types: 'event_type' },
  // ANNOUNCEMENT_TYPE
  'Communication.Announcement': { types: 'announcement_type' },
  // ASSIGNMENT_TYPE
  'Resource.Assignment': { types: 'assignment_type' },
  // TRIP_TYPE
  'Activity.Trip': { types: 'trip_type' },
  // BOOK_CATEGORY / LIBRARY
  'Library.Book': { categories: 'book_category' },
  // DIALOGUE CATEGORIES
  'Student.Dialogue': { categories: 'student_dialogue_category' },
  'Employee.Dialogue': { categories: 'employee_dialogue_category' },
  // INCIDENT_CATEGORY
  'Discipline.Incident': { categories: 'incident_category' },
  // MEMBER_CATEGORY
  'Contact.Contact': { categories: 'member_category' },
  // TRANSACTION_CATEGORY
  'Finance.Transaction': { categories: 'transaction_category' },
  // APPROVAL
  'Approval.Request': { groups: 'approval_request_group', natures: 'approval_request_nature', priorities: 'approval_request_priority' },
  'Approval.Type': { groups: 'approval_request_group', natures: 'approval_request_nature', priorities: 'approval_request_priority' },
  // RECEPTION PURPOSES
  'Reception.CallLog': { purposes: 'calling_purpose' },
  'Reception.GatePass': { purposes: 'gate_pass_purpose' },
  'Reception.VisitorLog': { purposes: 'visiting_purpose' },
  'Transport.VehicleTripRecord': { purposes: 'vehicle_trip_purpose' },
}

// Options page paths — used by the empty-select hint links.
export const OPTIONS_LIST_PATH = '/options'
export function optionsCreatePath(optionType) {
  return optionType ? `/options/create?type=${encodeURIComponent(optionType)}` : '/options'
}
export function optionsListPath(optionType) {
  return optionType ? `/options?type=${encodeURIComponent(optionType)}` : '/options'
}

// Resolve the OptionType for a field. Tries the per-entity map first (exact
// entityKey or any prefix segment), then the global key map.
export function resolveOptionType(entityKey, optionsKey) {
  if (!optionsKey) return null
  if (entityKey && OPTION_TYPE_BY_ENTITY[entityKey] && OPTION_TYPE_BY_ENTITY[entityKey][optionsKey]) {
    return OPTION_TYPE_BY_ENTITY[entityKey][optionsKey]
  }
  // layout key variants (EditRequest/ProfileEditRequest etc. share entity keys)
  if (entityKey && entityKey.includes('.')) {
    const seg = entityKey.split('.')
    for (let i = seg.length; i >= 1; i -= 1) {
      const prefix = seg.slice(0, i).join('.')
      if (OPTION_TYPE_BY_ENTITY[prefix] && OPTION_TYPE_BY_ENTITY[prefix][optionsKey]) {
        return OPTION_TYPE_BY_ENTITY[prefix][optionsKey]
      }
    }
  }
  return OPTION_TYPE_BY_KEY[optionsKey] || null
}
