// List-page extras registry (v1.5.17.0) — per-entity toolbar/panel behaviour
// captured LIVE from the old app (advacaold.bdi.bd v5.5.0) on 2026-11-30:
//   - Filter button  -> per-entity filter panel (fields verified on the old
//     filter drawer; filter param names verified against the untouched
//     v5.5.3 *ListService classes)
//   - Cog button     -> module config panel (GET/POST app/config?type=...)
//   - Dots menu      -> Import (only when the backend has an import route),
//     Refresh, Print, Generate PDF, Export to Excel (GET index+/export with
//     current filters), Export All to Excel (same + output=export_all_excel)
//   - table-columns  -> per-column visibility (defaultHidden mirrors the old
//     defaults, e.g. Nature/Created By unchecked on Enquiries)
//   - Empty state    -> "Manage all X" + description + Add button (old copy)
export const LIST_EXTRAS = {
  'Reception.Enquiry': {
    emptyText: 'Enquiries are the first step towards admission of a student. Record all the enquiries and convert them to registration.',
    import: true,
    exportAll: true,
    defaultHidden: ['nature', 'createdBy'],
    filters: [
      { n: 'number', l: 'Enquiry #', t: 'text' },
      { n: 'nature', l: 'Select Nature', t: 'select', optionsKey: 'natures', labelProp: 'label', valueProp: 'value' },
      { n: 'name', l: 'Name', t: 'text' },
      { n: 'contact_number', l: 'Contact Number', t: 'text' },
      { n: 'gender', l: 'Gender', t: 'radio', optionsKey: 'genders', labelProp: 'label', valueProp: 'value' },
      { n: 'period', l: 'Select Period', t: 'select', optionsKey: 'periods', labelProp: 'name', valueProp: 'uuid' },
      { n: 'stages', l: 'Select Enquiry Stage', t: 'select', optionsKey: 'stages', labelProp: 'name', valueProp: 'uuid' },
      { n: 'types', l: 'Select Enquiry Type', t: 'select', optionsKey: 'types', labelProp: 'name', valueProp: 'uuid' },
      { n: 'sources', l: 'Select Enquiry Source', t: 'select', optionsKey: 'sources', labelProp: 'name', valueProp: 'uuid' },
      { n: 'status', l: 'Select Status', t: 'select', optionsKey: 'statuses', labelProp: 'label', valueProp: 'value' },
      { n: 'employees', l: 'Assigned To', t: 'search-select', endpoint: '/app/employees/summary', valueProp: 'uuid' },
      { n: 'courses', l: 'Course', t: 'search-select', endpoint: '/app/academic/courses', valueProp: 'uuid', displayFormat: '{division.name} - {name}' },
      { n: 'start_date', l: 'Date From', t: 'date' },
      { n: 'end_date', l: 'Date To', t: 'date' },
      { n: 'previous_institute', l: 'Previous Institute', t: 'text' },
      { n: 'created_by', l: 'Created By', t: 'text' },
    ],
  },
  'Academic.Period': {
    emptyText: 'An academic period is a time frame during which the academic activities take place. Configure all the academic periods here.',
    filters: [
      { n: 'name', l: 'Name', t: 'text' },
      { n: 'code_number', l: 'Code', t: 'text' },
      { n: 'shortcode', l: 'Short Code', t: 'text' },
      { n: 'alias', l: 'Alias', t: 'text' },
      { n: 'start_date', l: 'Date From', t: 'date' },
      { n: 'end_date', l: 'Date To', t: 'date' },
    ],
  },
  'Reception.VisitorLog': {
    emptyText: 'Log all the visitors visiting the institution and mark their entry and exit time.',
    import: true,
    exportAll: true,
    configPanel: 'reception',
    filters: [
      { n: 'purpose', l: 'Select Visiting Purpose', t: 'select', optionsKey: 'purposes', labelProp: 'name', valueProp: 'uuid' },
      { n: 'name', l: 'Name', t: 'text' },
      { n: 'company_name', l: 'Company Name', t: 'text' },
      { n: 'contact_number', l: 'Contact Number', t: 'text' },
      { n: 'start_date', l: 'Date From', t: 'date' },
      { n: 'end_date', l: 'Date To', t: 'date' },
    ],
  },
  'Reception.GatePass': {
    emptyText: 'A gate pass is a document that permits a student or an employee to leave the premises during working hours.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      { n: 'to', l: 'Select To', t: 'select', options: [{ value: 'student', label: 'Student' }, { value: 'employee', label: 'Employee' }] },
      { n: 'purpose', l: 'Select Purpose', t: 'select', optionsKey: 'purposes', labelProp: 'name', valueProp: 'uuid' },
      { n: 'start_date', l: 'Date From', t: 'date' },
      { n: 'end_date', l: 'Date To', t: 'date' },
    ],
  },
  'Reception.Complaint': {
    emptyText: 'Record all the complaints and their resolution.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      { n: 'title', l: 'Title', t: 'text' },
      { n: 'name', l: 'Name', t: 'text' },
      { n: 'status', l: 'Select Status', t: 'select', options: [{ value: 'pending', label: 'Pending' }, { value: 'resolved', label: 'Resolved' }] },
      { n: 'start_date', l: 'Date From', t: 'date' },
      { n: 'end_date', l: 'Date To', t: 'date' },
    ],
  },
  'Reception.CallLog': {
    emptyText: 'Log all the incoming and outgoing calls.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      { n: 'purpose', l: 'Select Calling Purpose', t: 'select', optionsKey: 'purposes', labelProp: 'name', valueProp: 'uuid' },
      { n: 'name', l: 'Name', t: 'text' },
      { n: 'contact_number', l: 'Contact Number', t: 'text' },
      { n: 'start_date', l: 'Date From', t: 'date' },
      { n: 'end_date', l: 'Date To', t: 'date' },
    ],
  },
  'Reception.Query': {
    emptyText: 'Manage all the queries received from various sources and track their status.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      { n: 'name', l: 'Name', t: 'text' },
      { n: 'email', l: 'Email', t: 'text' },
      { n: 'contact_number', l: 'Contact Number', t: 'text' },
      { n: 'status', l: 'Select Status', t: 'select', options: [{ value: 'pending', label: 'Pending' }, { value: 'resolved', label: 'Resolved' }] },
      { n: 'subject', l: 'Subject', t: 'text' },
    ],
  },
  'Reception.Correspondence': {
    emptyText: 'Record all the correspondences (letters, emails, documents) received and sent.',
    exportAll: true,
    configPanel: 'reception',
  },
}

// Module config panels (Cog button). Reception panel verified live on the old
// app: number prefix/digit/suffix for the five reception modules; stored via
// POST app/config {type:'reception', ...} (StoreReceptionConfig).
export const CONFIG_PANELS = {
  reception: {
    title: 'Config',
    configType: 'reception',
    groups: [
      { label: 'Enquiry Number', keys: ['enquiry_number_prefix', 'enquiry_number_digit', 'enquiry_number_suffix'] },
      { label: 'Visitor Log Number', keys: ['visitor_log_number_prefix', 'visitor_log_number_digit', 'visitor_log_number_suffix'] },
      { label: 'Gate Pass Number', keys: ['gate_pass_number_prefix', 'gate_pass_number_digit', 'gate_pass_number_suffix'] },
      { label: 'Complaint Number', keys: ['complaint_number_prefix', 'complaint_number_digit', 'complaint_number_suffix'] },
      { label: 'Query Number', keys: ['query_number_prefix', 'query_number_digit', 'query_number_suffix'] },
    ],
    labels: {
      enquiry_number_prefix: 'Enquiry Number Prefix',
      enquiry_number_digit: 'Enquiry Number Digit',
      enquiry_number_suffix: 'Enquiry Number Suffix',
      visitor_log_number_prefix: 'Visitor Log Number Prefix',
      visitor_log_number_digit: 'Visitor Log Number Digit',
      visitor_log_number_suffix: 'Visitor Log Number Suffix',
      gate_pass_number_prefix: 'Gate Pass Number Prefix',
      gate_pass_number_digit: 'Gate Pass Number Digit',
      gate_pass_number_suffix: 'Gate Pass Number Suffix',
      complaint_number_prefix: 'Complaint Number Prefix',
      complaint_number_digit: 'Complaint Number Digit',
      complaint_number_suffix: 'Complaint Number Suffix',
      query_number_prefix: 'Query Number Prefix',
      query_number_digit: 'Query Number Digit',
      query_number_suffix: 'Query Number Suffix',
    },
  },
}

export function listExtras(entityKey) {
  if (!entityKey) return {}
  return LIST_EXTRAS[entityKey] || {}
}

export function configPanelFor(entityKey) {
  if (!entityKey) return null
  if (entityKey.startsWith('Reception.')) return CONFIG_PANELS.reception
  return CONFIG_PANELS[entityKey] || null
}
