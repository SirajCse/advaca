// Tool / report / print specs (v1.5.17.0) — every operational page the old
// app implements outside the generic CRUD engine. Contracts verified against
// the untouched v5.5.3 backend (routes/modules/*.php + Services).
//
// Engines:
//   MatrixToolPage — criteria form -> fetch rows -> editable table -> save
//   PrintToolPage  — criteria form -> open backend HTML in a print window /
//                    download PDF / show message (mode: html | message)
//   ReportPage     — criteria form -> JSON table (ListGenerator collections)

export const tools = {
  // ======================================================================
  // STUDENT OPERATIONS
  // ======================================================================
  student_attendance: {
    title: 'Student Attendance',
    description: 'Mark attendance batch-wise or subject-wise for a date.',
    preRequisite: 'app/student/attendance/pre-requisite',
    criteria: [
      { n: 'method', l: 'Method', t: 'select', key: 'methods', req: true },
      { n: 'date', l: 'Date', t: 'date', req: true },
      { n: 'batch', l: 'Batch', t: 'select', key: 'batches', req: true },
      { n: 'subject', l: 'Subject', t: 'select', key: 'subjects', endpoint: 'app/academic/subjects' },
      { n: 'session', l: 'Session', t: 'select', key: 'sessions' },
    ],
    fetch: { url: 'app/student/attendance/fetch' },
    fetchParams: { detail: 1 },
    columns: [
      { k: 'roll_number', l: 'Roll Number' },
      { k: 'name', l: 'Name' },
      { k: 'summary.present', l: 'Present' },
      { k: 'summary.total', l: 'Total' },
    ],
    rowFields: [{ n: 'attendance', l: 'Attendance', t: 'attendance-select' }],
    save: {
      url: 'app/student/attendance',
      successMessage: 'Attendance saved',
      build: ({ criteria, rows }) => {
        const students = rows
          .filter((r) => r.attendance)
          .map((r) => ({ uuid: r.uuid, attendance: r.attendance }))
        if (!students.length) return null
        const payload = {
          method: criteria.method,
          date: criteria.date,
          batch: criteria.batch,
          students,
        }
        if (criteria.method === 'subject_wise') {
          payload.subject = criteria.subject
          payload.session = criteria.session
        }
        return payload
      },
    },
  },

  student_roll_number: {
    title: 'Roll Number',
    description: 'Generate / edit roll numbers for a batch (numeric part; the prefix comes from the batch config).',
    preRequisite: 'app/student/roll-number/pre-requisite',
    criteria: [
      { n: 'batch', l: 'Batch', t: 'select', key: 'batches', req: true },
    ],
    fetch: { url: 'app/student/roll-number/fetch' },
    fetchParams: { show_all_student: 1 },
    columns: [
      { k: 'code_number', l: 'Admission Number' },
      { k: 'name', l: 'Name' },
      { k: 'batch_name', l: 'Batch' },
    ],
    rowFields: [{ n: 'roll_number', l: 'Roll Number', t: 'number' }],
    save: {
      url: 'app/student/roll-number',
      successMessage: 'Roll numbers saved',
      build: ({ rows, meta }) => {
        const prefix = String(meta?.roll_number_prefix || '')
        const students = rows.map((r) => {
          const raw = String(r.roll_number ?? '').trim()
          const numeric = raw ? Number(raw.replace(prefix, '')) : null
          return { uuid: r.uuid, number: numeric && !Number.isNaN(numeric) ? numeric : null }
        })
        return { batch: rows[0]?.batch_uuid, students }
      },
    },
  },

  student_subject: {
    title: 'Subject (Elective) Allocation',
    description: 'Opt students in / out of an elective subject.',
    preRequisite: 'app/student/subject/pre-requisite',
    criteria: [
      { n: 'batch', l: 'Batch', t: 'select', key: 'batches', req: true },
      { n: 'subject', l: 'Elective Subject', t: 'select', key: 'subjects', endpoint: 'app/academic/subjects', req: true },
    ],
    fetch: { url: 'app/student/subject/fetch' },
    columns: [
      { k: 'code_number', l: 'Admission Number' },
      { k: 'name', l: 'Name' },
    ],
    rowFields: [{ n: 'has_elective_subject', l: 'Opted In', t: 'row-switch' }],
    save: {
      url: 'app/student/subject',
      successMessage: 'Subject allocation saved',
      build: ({ criteria, rows }) => ({
        batch: criteria.batch,
        subject: criteria.subject,
        students: rows.map((r) => ({ uuid: r.uuid, has_elective_subject: !!r.has_elective_subject })),
      }),
    },
  },

  student_health_record: {
    title: 'Health Record',
    description: 'Record height / weight / chest / eye / dental hygiene for a batch on a date.',
    preRequisite: 'app/student/health-record/pre-requisite',
    criteria: [
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'date', l: 'Date', t: 'date', req: true },
    ],
    fetch: { url: 'app/student/health-record/fetch' },
    columns: [
      { k: 'code_number', l: 'Admission Number' },
      { k: 'name', l: 'Name' },
    ],
    rowFields: [
      { n: 'height', l: 'Height', t: 'number' },
      { n: 'weight', l: 'Weight', t: 'number' },
      { n: 'chest', l: 'Chest', t: 'number' },
      { n: 'left_eye', l: 'Left Eye', t: 'number' },
      { n: 'right_eye', l: 'Right Eye', t: 'number' },
      { n: 'dental_hygiene', l: 'Dental Hygiene', t: 'number' },
    ],
    save: {
      url: 'app/student/health-record',
      successMessage: 'Health records saved',
      build: ({ criteria, rows }) => ({
        date: criteria.date,
        batch: criteria.batch,
        students: rows.map((r) => ({
          uuid: r.uuid,
          height: r.height || null,
          weight: r.weight || null,
          chest: r.chest || null,
          left_eye: r.left_eye || null,
          right_eye: r.right_eye || null,
          dental_hygiene: r.dental_hygiene || null,
        })),
      }),
    },
  },

  student_timesheet_batch: {
    title: 'Batch Timesheet',
    description: 'Manually enter clock in / out for a batch on a date (empty both fields to remove the record).',
    preRequisite: 'app/student/timesheet/batch/pre-requisite',
    criteria: [
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'date', l: 'Date', t: 'date', req: true },
    ],
    fetch: { url: 'app/student/timesheet/batch/fetch' },
    columns: [
      { k: 'code_number', l: 'Admission Number' },
      { k: 'name', l: 'Name' },
    ],
    rowFields: [
      { n: 'in_at', l: 'Clock In', t: 'time' },
      { n: 'out_at', l: 'Clock Out', t: 'time' },
    ],
    save: {
      url: 'app/student/timesheet/batch',
      successMessage: 'Timesheet saved',
      build: ({ criteria, rows }) => ({
        batch: criteria.batch,
        date: criteria.date,
        students: rows.map((r) => ({ uuid: r.uuid, in_at: r.in_at || null, out_at: r.out_at || null })),
      }),
    },
  },

  student_fee_allocation: {
    title: 'Fee Allocation',
    description: 'Assign / update the fee structure of students of a batch.',
    preRequisite: 'app/student/fee-allocation/pre-requisite',
    criteria: [
      { n: 'action', l: 'Action', t: 'select', options: [{ label: 'Assign', value: 'assign' }, { label: 'Update', value: 'update' }], default: 'assign', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'fee_structure', l: 'Fee Structure', t: 'select', key: 'feeStructures' },
      { n: 'fee_concession', l: 'Fee Concession', t: 'select', key: 'feeConcessions' },
      { n: 'transport_circle', l: 'Transport Circle', t: 'select', key: 'transportCircles' },
      { n: 'direction', l: 'Direction', t: 'select', key: 'directions' },
    ],
    fetch: { url: 'app/student/fee-allocation/fetch' },
    fetchParams: {},
    rowSelect: true,
    columns: [
      { k: 'code_number', l: 'Admission Number' },
      { k: 'name', l: 'Name' },
      { k: 'fee_structure_name', l: 'Current Fee Structure' },
      { k: 'fee_concession_name', l: 'Concession' },
    ],
    saveHint: 'Select the students to allocate, then Save.',
    save: {
      url: 'app/student/fee-allocation',
      successMessage: 'Fee allocation saved',
      build: ({ criteria, selected }) => {
        if (!selected.length) return null
        const payload = {
          action: criteria.action || 'assign',
          batch: criteria.batch,
          students: selected,
        }
        if (criteria.fee_structure) payload.fee_structure = criteria.fee_structure
        if (criteria.fee_concession) payload.fee_concession = criteria.fee_concession
        if (criteria.transport_circle) {
          payload.transport_circle = criteria.transport_circle
          payload.direction = criteria.direction || 'roundtrip'
        }
        return payload
      },
    },
  },

  student_service_allocation: {
    title: 'Service Allocation',
    description: 'Opt students in / out of services (mess, transport, hostel).',
    preRequisite: 'app/student/service-allocation/pre-requisite',
    criteria: [
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'type', l: 'Service', t: 'select', key: 'types', req: true },
      { n: 'request_type', l: 'Request Type', t: 'select', key: 'requestTypes', default: 'opt_in', req: true },
      { n: 'transport_stoppage', l: 'Transport Stoppage', t: 'select', key: 'transportStoppages' },
    ],
    fetch: { url: 'app/student/service-allocation/fetch' },
    rowSelect: true,
    columns: [
      { k: 'code_number', l: 'Admission Number' },
      { k: 'name', l: 'Name' },
      { k: 'opt_in', l: 'Currently Opted In' },
      { k: 'transport_stoppage', l: 'Stoppage' },
    ],
    saveHint: 'Select the students to opt in / out, then Save.',
    save: {
      url: 'app/student/service-allocation',
      successMessage: 'Service allocation saved',
      build: ({ criteria, selected }) => {
        if (!selected.length) return null
        const payload = {
          batch: criteria.batch,
          type: criteria.type,
          request_type: criteria.request_type,
          students: selected,
        }
        if (criteria.type === 'transport' && criteria.transport_stoppage) {
          payload.transport_stoppage = criteria.transport_stoppage
        }
        return payload
      },
    },
  },

  student_promotion: {
    title: 'Promotion',
    description: 'Promote selected students to a new batch / period, or mark them as alumni.',
    preRequisite: 'app/student/promotion/pre-requisite',
    criteria: [
      { n: 'batch', l: 'Current Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'period', l: 'Target Period', t: 'select', key: 'periods' },
      { n: 'new_batch', l: 'New Batch', t: 'select', endpoint: 'app/academic/batches' },
      { n: 'date', l: 'Date', t: 'date', req: true },
      { n: 'mark_as_alumni', l: 'Mark as alumni', t: 'switch' },
      { n: 'assign_fee', l: 'Assign fee', t: 'switch' },
      { n: 'fee_structure', l: 'Fee Structure', t: 'select', endpoint: 'app/finance/fee-structures' },
    ],
    fetch: { url: 'app/student/promotion/fetch' },
    rowSelect: true,
    columns: [
      { k: 'code_number', l: 'Admission Number' },
      { k: 'name', l: 'Name' },
      { k: 'batch_name', l: 'Current Batch' },
    ],
    saveHint: 'Select the students to promote, then Save.',
    save: {
      url: 'app/student/promotion',
      successMessage: 'Students promoted',
      build: ({ criteria, selected }) => {
        if (!selected.length) return null
        const payload = { students: selected, mark_as_alumni: !!criteria.mark_as_alumni }
        if (criteria.mark_as_alumni) return payload
        payload.period = criteria.period
        payload.date = criteria.date
        payload.new_batch = criteria.new_batch
        if (criteria.assign_fee) {
          payload.assign_fee = true
          if (criteria.fee_structure) payload.fee_structure = criteria.fee_structure
        }
        return payload
      },
    },
  },

  student_migrate_attendance: {
    title: 'Migrate Attendance',
    description: 'Move a student\u2019s attendance records from the previous batch to their current batch.',
    preRequisite: null,
    criteria: [
      { n: 'student', l: 'Student', t: 'select', endpoint: 'app/students', req: true },
      { n: 'previous_batch', l: 'Previous Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'start_date', l: 'Start Date', t: 'date', req: true },
      { n: 'end_date', l: 'End Date', t: 'date', req: true },
    ],
    columns: [],
    rowFields: [],
    save: {
      url: 'app/student/attendance/migrate',
      successMessage: 'Attendance migrated',
      build: ({ criteria }) => ({
        student: criteria.student,
        previous_batch: criteria.previous_batch,
        start_date: criteria.start_date,
        end_date: criteria.end_date,
      }),
    },
  },

  student_absentee: {
    title: 'Absentee List',
    description: 'Students absent on a date. (The v5.5.3 backend absentee endpoint currently returns an empty list.)',
    preRequisite: 'app/student/attendance/absentees/pre-requisite',
    criteria: [
      { n: 'date', l: 'Date', t: 'date' },
    ],
    fetch: { url: 'app/student/attendance/absentees' },
    columns: [{ k: 'name', l: 'Name' }],
    rowFields: [],
  },

  // ======================================================================
  // EMPLOYEE OPERATIONS
  // ======================================================================
  employee_attendance_mark: {
    title: 'Mark Employee Attendance',
    description: 'Set the attendance type of employees for a date.',
    preRequisite: 'app/employee/attendance/pre-requisite',
    criteria: [
      { n: 'date', l: 'Date', t: 'date', req: true },
      { n: 'departments', l: 'Department', t: 'select', endpoint: 'app/employee/departments' },
      { n: 'designations', l: 'Designation', t: 'select', endpoint: 'app/employee/designations' },
    ],
    fetch: { url: 'app/employee/attendance/fetch' },
    columns: [
      { k: 'code_number', l: 'Code' },
      { k: 'name', l: 'Name' },
      { k: 'department', l: 'Department' },
      { k: 'designation', l: 'Designation' },
      { k: 'attendance_type', l: 'Current' },
    ],
    rowFields: [
      { n: 'attendance_type', l: 'Attendance Type', t: 'row-select', key: 'attendanceTypes' },
      { n: 'remarks', l: 'Remarks' },
    ],
    save: {
      url: 'app/employee/attendance/mark',
      successMessage: 'Attendance saved',
      build: ({ criteria, rows }) => {
        const employees = rows
          .filter((r) => r.attendance_type || r.remarks)
          .map((r) => ({ uuid: r.uuid, attendance_type: r.attendance_type || null, remarks: r.remarks || null }))
        if (!employees.length) return null
        const payload = { date: criteria.date, employees }
        if (criteria.departments) payload.departments = [criteria.departments]
        if (criteria.designations) payload.designations = [criteria.designations]
        return payload
      },
    },
  },

  // ======================================================================
  // EXAM OPERATIONS
  // ======================================================================
  exam_mark: {
    title: 'Mark Record',
    description: 'Enter subject marks of an exam for a batch (per assessment).',
    preRequisite: 'app/exam/mark/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'subject', l: 'Subject', t: 'select', endpoint: 'app/academic/subjects', req: true },
      { n: 'attempt', l: 'Attempt', t: 'select', key: 'attempts', req: true },
    ],
    fetch: { url: 'app/exam/mark/fetch' },
    columns: [
      { k: 'roll_number', l: 'Roll Number' },
      { k: 'name', l: 'Name' },
    ],
    rowFields: [{ n: 'comment', l: 'Comment' }],
    save: {
      url: 'app/exam/mark',
      successMessage: 'Marks saved',
      build: ({ criteria, rows }) => ({
        exam: criteria.exam,
        batch: criteria.batch,
        subject: criteria.subject,
        students: rows.map((r) => ({
          uuid: r.uuid,
          comment: r.comment || null,
          is_not_applicable: !!r.is_not_applicable,
          marks: (r.marks || [])
            .filter((m) => m.obtained_mark !== '' && m.obtained_mark !== undefined && m.obtained_mark !== null)
            .map((m) => ({ code: m.code, obtained_mark: m.obtained_mark === 'A' ? 'A' : Number(m.obtained_mark) })),
        })),
      }),
    },
  },

  exam_attendance: {
    title: 'Exam Attendance',
    description: 'Record the number of exam days attended per student.',
    preRequisite: 'app/exam/attendance/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
    ],
    extras: { total_working_days: '' },
    extrasFields: [{ n: 'total_working_days', l: 'Total Working Days', t: 'number' }],
    fetch: { url: 'app/exam/attendance/fetch' },
    columns: [
      { k: 'roll_number', l: 'Roll Number' },
      { k: 'name', l: 'Name' },
    ],
    rowFields: [
      { n: 'attendance', l: 'Days Attended', t: 'number' },
      { n: 'comment', l: 'Comment' },
    ],
    save: {
      url: 'app/exam/attendance',
      successMessage: 'Exam attendance saved',
      build: ({ criteria, extras, rows }) => ({
        exam: criteria.exam,
        batch: criteria.batch,
        total_working_days: Number(extras.total_working_days || 0),
        students: rows.map((r) => ({
          uuid: r.uuid,
          attendance: r.attendance === '' || r.attendance === undefined ? null : Number(r.attendance),
          comment: r.comment || null,
          is_not_applicable: !!r.is_not_applicable,
        })),
      }),
    },
  },

  exam_comment: {
    title: 'Comment Record',
    description: 'Record the result and comments per student for an exam.',
    preRequisite: 'app/exam/comment/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
    ],
    fetch: { url: 'app/exam/comment/fetch' },
    columns: [
      { k: 'roll_number', l: 'Roll Number' },
      { k: 'name', l: 'Name' },
    ],
    rowFields: [
      { n: 'result', l: 'Result' },
      { n: 'comment', l: 'Comment' },
      { n: 'incharge_comment', l: 'Incharge Comment' },
    ],
    save: {
      url: 'app/exam/comment',
      successMessage: 'Comments saved',
      build: ({ criteria, rows }) => ({
        exam: criteria.exam,
        batch: criteria.batch,
        students: rows.map((r) => ({
          uuid: r.uuid,
          result: r.result || null,
          comment: r.comment || null,
          incharge_comment: r.incharge_comment || null,
          is_not_applicable: !!r.is_not_applicable,
        })),
      }),
    },
  },

  exam_observation_mark: {
    title: 'Observation Mark',
    description: 'Enter observation parameter marks (requires the exam schedule to have an observation).',
    preRequisite: 'app/exam/observation-mark/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
    ],
    fetch: { url: 'app/exam/observation-mark/fetch' },
    columns: [
      { k: 'roll_number', l: 'Roll Number' },
      { k: 'name', l: 'Name' },
    ],
    rowFields: [{ n: 'comment', l: 'Comment' }],
    save: {
      url: 'app/exam/observation-mark',
      successMessage: 'Observation marks saved',
      build: ({ criteria, rows }) => ({
        exam: criteria.exam,
        batch: criteria.batch,
        students: rows.map((r) => ({
          uuid: r.uuid,
          comment: r.comment || null,
          is_not_applicable: !!r.is_not_applicable,
          marks: (r.marks || [])
            .filter((m) => m.obtained_mark !== '' && m.obtained_mark !== undefined && m.obtained_mark !== null)
            .map((m) => ({ code: m.code, obtained_mark: Number(m.obtained_mark) })),
        })),
      }),
    },
  },

  exam_competency_evaluation: {
    title: 'Competency Evaluation',
    description: 'Evaluate competency indicators per student (grades come from the exam\u2019s observation grade).',
    mode: 'competency',
    preRequisite: 'app/exam/competency-evaluation/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'student', l: 'Student', t: 'select', endpoint: 'app/students', req: true },
    ],
    fetch: { url: 'app/exam/competency-evaluation/fetch' },
    columns: [],
    rowFields: [],
    save: {
      url: 'app/exam/competency-evaluation',
      successMessage: 'Competency evaluation saved',
      build: () => ({}), // payload built by the engine in competency mode
    },
  },

  // ======================================================================
  // PRINT / GENERATOR TOOLS
  // ======================================================================
  exam_admit_card: {
    title: 'Admit Card',
    description: 'Generate printable admit cards for an exam.',
    mode: 'html',
    url: 'app/exam/admit-card',
    preRequisite: 'app/exam/admit-card/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'attempt', l: 'Attempt', t: 'select', key: 'attempts', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'column', l: 'Cards per Row', t: 'select', options: [{ label: '1', value: 1 }, { label: '2', value: 2 }], default: 1, req: true },
    ],
    extraParams: { show_sno: 1 },
  },

  marksheet_legacy: {
    title: 'Marksheet (Legacy)',
    description: 'Generate the legacy marksheet print for a batch.',
    mode: 'html',
    url: 'app/exam/marksheet',
    preRequisite: 'app/exam/marksheet/pre-requisite',
    criteria: [
      { n: 'type', l: 'Type', t: 'select', key: 'types', req: true },
      { n: 'term', l: 'Term', t: 'select', key: 'terms' },
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams' },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'column', l: 'Column', t: 'select', options: [{ label: '1', value: 1 }, { label: '2', value: 2 }], default: 1, req: true },
    ],
    extraParams: { margin_top: 10, show_sno: 1 },
  },

  marksheet_process: {
    title: 'Process Marksheet',
    description: 'Process the marksheet results of an exam (sets the schedule status to processed).',
    mode: 'message',
    url: 'app/exam/marksheet/process',
    preRequisite: 'app/exam/marksheet/process/pre-requisite',
    criteria: [
      { n: 'type', l: 'Type', t: 'select', key: 'types', req: true },
      { n: 'term', l: 'Term', t: 'select', key: 'terms' },
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams' },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'template', l: 'Template', t: 'select', key: 'templates', req: true },
      { n: 'attempt', l: 'Attempt', t: 'select', key: 'attempts', req: true },
      { n: 'result_date', l: 'Result Date', t: 'date', req: true },
    ],
  },

  marksheet_print: {
    title: 'Print Marksheet',
    description: 'Print processed marksheets (the exam must be processed first).',
    mode: 'html',
    url: 'app/exam/marksheet/print',
    preRequisite: 'app/exam/marksheet/print/pre-requisite',
    criteria: [
      { n: 'type', l: 'Type', t: 'select', key: 'types', req: true },
      { n: 'attempt', l: 'Attempt', t: 'select', key: 'attempts', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams' },
      { n: 'term', l: 'Term', t: 'select', key: 'terms' },
    ],
    extraParams: { column: 1, margin_top: 10, show_all_student: 1 },
  },

  exam_report_mark_summary: {
    title: 'Mark Summary Report',
    description: 'Subject-wise mark summary of an exam (printable).',
    mode: 'html',
    url: 'app/exam/reports/mark-summary',
    preRequisite: 'app/exam/reports/mark-summary/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'attempt', l: 'Attempt', t: 'select', key: 'attempts', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
    ],
    extraParams: { show_all_student: 1 },
  },

  exam_report_exam_summary: {
    title: 'Exam Summary Report',
    description: 'Result summary of an exam (printable).',
    mode: 'html',
    url: 'app/exam/reports/exam-summary',
    preRequisite: 'app/exam/reports/exam-summary/pre-requisite',
    criteria: [
      { n: 'exam', l: 'Exam', t: 'select', key: 'exams', req: true },
      { n: 'attempt', l: 'Attempt', t: 'select', key: 'attempts', req: true },
      { n: 'batch', l: 'Batch', t: 'select', endpoint: 'app/academic/batches', req: true },
    ],
    extraParams: { show_all_student: 1, show_sno: 1 },
  },

  library_book_labels: {
    title: 'Book Labels',
    description: 'Print QR labels for book copies between two copy numbers.',
    mode: 'html',
    url: 'app/library/book/labels',
    preRequisite: 'app/library/book/labels/pre-requisite',
    criteria: [
      { n: 'start_number', l: 'Start Number', t: 'number', req: true },
      { n: 'end_number', l: 'End Number', t: 'number', req: true },
      { n: 'column', l: 'Columns', t: 'number', default: 2, req: true },
      { n: 'label_per_page', l: 'Labels per Page', t: 'number', default: 40, req: true },
    ],
  },

  inventory_stock_item_labels: {
    title: 'Stock Item Labels',
    description: 'Print QR labels for a stock item\u2019s copies.',
    mode: 'html',
    url: 'app/inventory/stock-item/labels',
    preRequisite: 'app/inventory/stock-item/labels/pre-requisite',
    criteria: [
      { n: 'code', l: 'Stock Item', t: 'select', endpoint: 'app/inventory/stock-items', req: true },
      { n: 'start_number', l: 'Start Number', t: 'number', req: true },
      { n: 'end_number', l: 'End Number', t: 'number', req: true },
      { n: 'column', l: 'Columns', t: 'number', default: 2, req: true },
      { n: 'label_per_page', l: 'Labels per Page', t: 'number', default: 40, req: true },
    ],
  },

  academic_id_cards: {
    title: 'ID Cards',
    description: 'Generate printable ID cards from a template.',
    mode: 'html',
    url: 'app/academic/id-cards',
    preRequisite: 'app/academic/id-cards/pre-requisite',
    criteria: [
      { n: 'template', l: 'Template', t: 'select', key: 'templates', req: true },
      { n: 'batch', l: 'Batch', t: 'select', key: 'batches' },
      { n: 'column', l: 'Cards per Row', t: 'number', default: 2, req: true },
      { n: 'card_per_page', l: 'Cards per Page', t: 'number', default: 8 },
    ],
  },

  resource_book_lists: {
    title: 'Book List',
    description: 'Download the book list of a course (PDF).',
    mode: 'html',
    url: 'app/resource/book-lists/{course}',
    preRequisite: 'app/resource/book-lists/pre-requisite',
    criteria: [
      { n: 'course', l: 'Course', t: 'select', key: 'courses', req: true },
    ],
  },

  // ======================================================================
  // REPORTS (JSON tables)
  // ======================================================================
  finance_report_day_book: {
    title: 'Day Book',
    url: 'app/finance/reports/day-book',
    preRequisite: 'app/finance/reports/day-book/pre-requisite',
    criteria: [{ n: 'date', l: 'Date', t: 'date' }],
  },
  finance_report_fee_payment: {
    title: 'Fee Payment',
    url: 'app/finance/reports/fee-payment',
    preRequisite: 'app/finance/reports/fee-payment/pre-requisite',
    criteria: [
      { n: 'start_date', l: 'Start Date', t: 'date' },
      { n: 'end_date', l: 'End Date', t: 'date' },
    ],
  },
  finance_report_online_fee_payment: {
    title: 'Online Fee Payment',
    url: 'app/finance/reports/online-fee-payment',
    preRequisite: 'app/finance/reports/online-fee-payment/pre-requisite',
    criteria: [
      { n: 'start_date', l: 'Start Date', t: 'date' },
      { n: 'end_date', l: 'End Date', t: 'date' },
    ],
  },
  finance_report_bank_transfer: {
    title: 'Bank Transfer',
    url: 'app/finance/reports/bank-transfer',
    preRequisite: 'app/finance/reports/bank-transfer/pre-requisite',
    criteria: [
      { n: 'start_date', l: 'Start Date', t: 'date' },
      { n: 'end_date', l: 'End Date', t: 'date' },
    ],
  },
  finance_report_fee_refund: {
    title: 'Fee Refund',
    url: 'app/finance/reports/fee-refund',
    preRequisite: 'app/finance/reports/fee-refund/pre-requisite',
    criteria: [
      { n: 'start_date', l: 'Start Date', t: 'date' },
      { n: 'end_date', l: 'End Date', t: 'date' },
    ],
  },
  finance_report_fee_summary: {
    title: 'Fee Summary',
    url: 'app/finance/reports/fee-summary',
    preRequisite: 'app/finance/reports/fee-summary/pre-requisite',
    criteria: [
      { n: 'status', l: 'Status', t: 'select', options: [{ label: 'Studying', value: 'studying' }, { label: 'Passed', value: 'passed' }, { label: 'Failed', value: 'failed' }] },
    ],
  },
  finance_report_fee_concession: {
    title: 'Fee Concession',
    url: 'app/finance/reports/fee-concession',
    preRequisite: 'app/finance/reports/fee-concession/pre-requisite',
    criteria: [
      { n: 'start_date', l: 'Start Date', t: 'date' },
      { n: 'end_date', l: 'End Date', t: 'date' },
    ],
    extraParams: { status: 'studying' },
  },
  finance_report_fee_concession_summary: {
    title: 'Fee Concession Summary',
    url: 'app/finance/reports/fee-concession-summary',
    preRequisite: 'app/finance/reports/fee-concession-summary/pre-requisite',
    criteria: [],
  },
  finance_report_installment_wise_fee_due: {
    title: 'Installment-wise Fee Due',
    url: 'app/finance/reports/installment-wise-fee-due',
    preRequisite: 'app/finance/reports/installment-wise-fee-due/pre-requisite',
    criteria: [],
  },
  finance_report_fee_due: {
    title: 'Fee Due',
    url: 'app/finance/reports/fee-due',
    preRequisite: 'app/finance/reports/fee-due/pre-requisite',
    criteria: [],
  },
  finance_report_fee_head: {
    title: 'Fee Head Report',
    url: 'app/finance/reports/fee-head',
    preRequisite: 'app/finance/reports/fee-head/pre-requisite',
    criteria: [],
  },
  finance_report_head_wise_fee_payment: {
    title: 'Head-wise Fee Payment',
    url: 'app/finance/reports/head-wise-fee-payment',
    preRequisite: 'app/finance/reports/head-wise-fee-payment/pre-requisite',
    criteria: [
      { n: 'start_date', l: 'Start Date', t: 'date' },
      { n: 'end_date', l: 'End Date', t: 'date' },
    ],
  },
  finance_report_payment_method_wise_fee_payment: {
    title: 'Payment Method-wise Fee Payment',
    url: 'app/finance/reports/payment-method-wise-fee-payment',
    preRequisite: 'app/finance/reports/payment-method-wise-fee-payment/pre-requisite',
    criteria: [
      { n: 'start_date', l: 'Start Date', t: 'date' },
      { n: 'end_date', l: 'End Date', t: 'date' },
    ],
  },

  student_report_date_wise_attendance: {
    title: 'Date-wise Attendance Report',
    url: 'app/student/reports/date-wise-attendance',
    preRequisite: 'app/student/reports/date-wise-attendance/pre-requisite',
    criteria: [],
  },
  student_report_batch_wise_attendance: {
    title: 'Batch-wise Attendance Report',
    url: 'app/student/reports/batch-wise-attendance',
    preRequisite: 'app/student/reports/batch-wise-attendance/pre-requisite',
    criteria: [],
  },
  student_report_subject_wise_attendance: {
    title: 'Subject-wise Attendance Report',
    url: 'app/student/reports/subject-wise-attendance',
    preRequisite: 'app/student/reports/subject-wise-attendance/pre-requisite',
    criteria: [],
  },
  student_report_subject_wise_student: {
    title: 'Subject-wise Student Report',
    url: 'app/student/reports/subject-wise-student',
    preRequisite: 'app/student/reports/subject-wise-student/pre-requisite',
    criteria: [],
  },
  student_report_daily_access_report: {
    title: 'Daily Access Report',
    url: 'app/student/reports/daily-access-report',
    preRequisite: 'app/student/reports/daily-access-report/pre-requisite',
    criteria: [],
  },

  resource_report_date_wise_student_diary: {
    title: 'Date-wise Student Diary',
    url: 'app/resource/reports/date-wise-student-diary',
    preRequisite: 'app/resource/reports/date-wise-student-diary/pre-requisite',
    criteria: [],
  },
  resource_report_date_wise_assignment: {
    title: 'Date-wise Assignment',
    url: 'app/resource/reports/date-wise-assignment',
    preRequisite: 'app/resource/reports/date-wise-assignment/pre-requisite',
    criteria: [],
  },
  resource_report_date_wise_learning_material: {
    title: 'Date-wise Learning Material',
    url: 'app/resource/reports/date-wise-learning-material',
    preRequisite: 'app/resource/reports/date-wise-learning-material/pre-requisite',
    criteria: [],
  },

  transport_report_batch_wise_route: {
    title: 'Batch-wise Route Report',
    url: 'app/transport/reports/batch-wise-route',
    preRequisite: 'app/transport/reports/batch-wise-route/pre-requisite',
    criteria: [],
  },
  transport_report_route_wise_student: {
    title: 'Route-wise Student Report',
    url: 'app/transport/reports/route-wise-student',
    preRequisite: 'app/transport/reports/route-wise-student/pre-requisite',
    criteria: [],
  },

  library_report_top_borrower: {
    title: 'Top Borrower Report',
    url: 'app/library/reports/top-borrower',
    preRequisite: 'app/library/reports/top-borrower/pre-requisite',
    criteria: [],
  },
  library_report_top_borrowed_book: {
    title: 'Top Borrowed Book Report',
    url: 'app/library/reports/top-borrowed-book',
    preRequisite: 'app/library/reports/top-borrowed-book/pre-requisite',
    criteria: [],
  },

  inventory_report_item_summary: {
    title: 'Item Summary Report',
    url: 'app/inventory/reports/item-summary',
    preRequisite: 'app/inventory/reports/item-summary/pre-requisite',
    criteria: [],
  },
}

export default tools
