// List-page extras registry (v1.5.17.0, regenerated 2026-12-11) —
// per-entity toolbar/panel behaviour for EVERY list page, so the new SPA shows
// the same header buttons as the old app (full-site parity):
//   Add (labelled) · Filter (per-entity drawer fields) · Cog (module config)
//   Reorder (backend <key>/reorder verified) · Incharge/extra header links
//   (captured live from advacaold crawl) · table-columns visibility menu
//   · dots menu (Import/Refresh/Print/PDF/Export/Export All)
//   · per-row 3-dot action menu (Show/Edit/Duplicate/Delete + extras)
// The 16 entries verified live on the old app (filters, row menus, reorder
// scopes) are kept verbatim below.
export const LIST_EXTRAS = {
  'Academic.Batch': {
    headerActions: [
      {
        label: 'Incharge',
        path: '/academic/batch-incharges'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.BatchIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.Book': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'author',
        l: 'Author',
        t: 'text'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.BookList': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'author',
        l: 'Author',
        t: 'text'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.Certificate': {
    headerActions: [
      {
        label: 'Certificate Template',
        path: '/academic/certificate-templates'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.CertificateTemplate': {
    headerActions: [
      {
        label: 'Certificate',
        path: '/academic/certificates'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.ClassTiming': {
    filters: [
      {
        n: 'name',
        l: 'Session Name',
        t: 'text'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.Config': {
    configPage: '/academic/config/general'
  },
  'Academic.CourseIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.DepartmentIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.DivisionIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.EnrollmentSeat': {
    configPage: '/academic/config/general'
  },
  'Academic.IdCardTemplate': {
    headerActions: [
      {
        label: 'ID Card',
        path: '/academic/id-cards'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.ProgramIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.ProgramType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.Session': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.SubjectIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Academic.Timetable': {
    headerActions: [
      {
        label: 'Print Teacher Timetable',
        path: '/academic/timetable'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Activity.Trip': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ]
  },
  'Approval.Config': {
    configPage: '/approval/config/general'
  },
  'Approval.Request': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/approval/config/general'
  },
  'Approval.RequestPending': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/approval/config/general'
  },
  'Approval.RequestProcessed': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/approval/config/general'
  },
  'Approval.Type': {
    headerActions: [
      {
        label: 'Request',
        path: '/approval/requests'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'sub_type',
        l: 'Sub Type',
        t: 'select',
        options: [
          {
            value: 'present',
            label: 'Present'
          },
          {
            value: 'absent',
            label: 'Absent'
          }
        ]
      }
    ],
    configPage: '/approval/config/general'
  },
  'Asset.BuildingBlock': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ]
  },
  'Asset.BuildingFloor': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ]
  },
  'Asset.BuildingRoom': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Number',
        t: 'text'
      }
    ]
  },
  'Blog.Blog': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/blogs/config/general'
  },
  'Blog.Config': {
    configPage: '/blogs/config/general'
  },
  'Calendar.Celebration': {
    configPage: '/calendar/config/general'
  },
  'Calendar.Config': {
    configPage: '/calendar/config/general'
  },
  'Calendar.Event': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/calendar/config/general'
  },
  'Calendar.Holiday': {
    filters: [
      {
        n: 'type',
        l: 'Type',
        t: 'select',
        options: [
          {
            value: 'range',
            label: 'Range'
          },
          {
            value: 'dates',
            label: 'Dates'
          },
          {
            value: 'weekend',
            label: 'Weekend'
          }
        ]
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/calendar/config/general'
  },
  'Communication.Announcement': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/communication/config/general'
  },
  'Communication.Config': {
    configPage: '/communication/config/general'
  },
  'Communication.Email': {
    configPage: '/communication/config/general'
  },
  'Communication.PushMessage': {
    configPage: '/communication/config/general'
  },
  'Communication.SMS': {
    configPage: '/communication/config/general'
  },
  'Communication.WhatsApp': {
    configPage: '/communication/config/general'
  },
  'Config.Locale': {
    filters: [
      {
        n: 'name',
        l: 'Locale Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Locale Code',
        t: 'text'
      }
    ]
  },
  'Contact.Config': {
    configPage: '/contact/config/general'
  },
  'Contact.ConfigDocumentType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/contact/config/general'
  },
  'Contact.Contact': {
    filters: [
      {
        n: 'first_name',
        l: 'First Name',
        t: 'text'
      },
      {
        n: 'last_name',
        l: 'Last Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      }
    ],
    configPage: '/contact/config/general'
  },
  'Device.Device': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      }
    ]
  },
  'Discipline.Config': {
    configPage: '/discipline/config/general'
  },
  'Discipline.Incident': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/discipline/config/general'
  },
  'Employee.Account': {
    filters: [
      {
        n: 'name',
        l: 'Account Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Account number',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Accounts': {
    filters: [
      {
        n: 'name',
        l: 'Account Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Account number',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.AttendanceTimesheet': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.AttendanceType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'sub_type',
        l: 'Sub Type',
        t: 'select',
        options: [
          {
            value: 'present',
            label: 'Present'
          },
          {
            value: 'absent',
            label: 'Absent'
          }
        ]
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.AttendanceWorkShift': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Config': {
    configPage: '/employees/config/general'
  },
  'Employee.Department': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Designation': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Document': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Number',
        t: 'text'
      },
      {
        n: 'issue_date',
        l: 'Issue Date',
        t: 'date'
      },
      {
        n: 'start_date',
        l: 'Validity Start',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Validity End',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Documents': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Number',
        t: 'text'
      },
      {
        n: 'issue_date',
        l: 'Issue Date',
        t: 'date'
      },
      {
        n: 'start_date',
        l: 'Validity Start',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Validity End',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.EditRequest': {
    configPage: '/employees/config/general'
  },
  'Employee.Employee': {
    filters: [
      {
        n: 'employee_type',
        l: 'Employee Type',
        t: 'select',
        options: [
          {
            value: 'new',
            label: 'New'
          },
          {
            value: 'existing',
            label: 'Existing'
          },
          {
            value: 'other_team_member',
            label: 'Other Team Member'
          }
        ]
      },
      {
        n: 'addition_scope',
        l: 'Scope',
        t: 'select',
        options: [
          {
            value: 'guest',
            label: 'Guest'
          },
          {
            value: 'transfer',
            label: 'Transfer'
          }
        ]
      },
      {
        n: 'first_name',
        l: 'First Name',
        t: 'text'
      },
      {
        n: 'last_name',
        l: 'Last Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Experience': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Experiences': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.LeaveAllocation': {
    configPage: '/employees/config/general'
  },
  'Employee.LeaveRequest': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.LeaveType': {
    configPage: '/employees/config/general'
  },
  'Employee.Payroll': {
    filters: [
      {
        n: 'start_date',
        l: 'Period',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Period',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.PayrollPayHead': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.PayrollSalaryStructure': {
    configPage: '/employees/config/general'
  },
  'Employee.PayrollSalaryTemplate': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Qualification': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Employee.Qualifications': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/employees/config/general'
  },
  'Exam.Assessment': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/exam/config/general'
  },
  'Exam.Competency': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/exam/config/general'
  },
  'Exam.Config': {
    configPage: '/exam/config/general'
  },
  'Exam.Form': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'due_date',
        l: 'Due Date',
        t: 'date'
      }
    ],
    configPage: '/exam/config/general'
  },
  'Exam.Grade': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/exam/config/general'
  },
  'Exam.Observation': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/exam/config/general'
  },
  'Exam.OnlineExam': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/exam/config/general'
  },
  'Exam.Schedule': {
    configPage: '/exam/config/general'
  },
  'Finance.Config': {
    configPage: '/finance/config/general'
  },
  'Finance.DayClosure': {
    configPage: '/finance/config/general'
  },
  'Finance.FeeConcession': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'transport_type',
        l: 'Transport Concession Type',
        t: 'select',
        options: [
          {
            value: 'percent',
            label: 'Percent'
          },
          {
            value: 'amount',
            label: 'Amount'
          }
        ]
      },
      {
        n: 'transport_secondary_type',
        l: 'Transport Concession Type',
        t: 'select',
        options: [
          {
            value: 'percent',
            label: 'Percent'
          },
          {
            value: 'amount',
            label: 'Amount'
          }
        ]
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.FeeGroup': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Shortcode',
        t: 'text'
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.FeeHead': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'tax_type',
        l: 'Type',
        t: 'select',
        options: [
          {
            value: 'inclusive',
            label: 'Inclusive'
          },
          {
            value: 'exclusive',
            label: 'Exclusive'
          }
        ]
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.FeeStructure': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.FeeStructureComponent': {
    configPage: '/finance/config/general'
  },
  'Finance.Ledger': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.LedgerType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.PaymentMethod': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.Receipt': {
    filters: [
      {
        n: 'type',
        l: 'Type',
        t: 'select',
        options: [
          {
            value: 'student',
            label: 'Student'
          },
          {
            value: 'employee',
            label: 'Employee'
          },
          {
            value: 'other',
            label: 'Other'
          }
        ]
      },
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      }
    ],
    configPage: '/finance/config/general'
  },
  'Finance.Transaction': {
    filters: [
      {
        n: 'issue_date',
        l: 'Issue Date',
        t: 'date'
      },
      {
        n: 'due_date',
        l: 'Due Date',
        t: 'date'
      }
    ],
    configPage: '/finance/config/general'
  },
  'Form.Form': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'due_date',
        l: 'Due Date',
        t: 'date'
      }
    ]
  },
  'Gallery.Config': {
    configPage: '/gallery/config/general'
  },
  'Gallery.Gallery': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/gallery/config/general'
  },
  'Guardian.Config': {
    configPage: '/guardians/config/general'
  },
  'Guardian.Guardian': {
    filters: [
      {
        n: 'first_name',
        l: 'First Name',
        t: 'text'
      },
      {
        n: 'last_name',
        l: 'Last Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      },
      {
        n: 'type',
        l: 'Type',
        t: 'select',
        options: [
          {
            value: 'new',
            label: 'New'
          },
          {
            value: 'existing',
            label: 'Existing'
          }
        ]
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/guardians/config/general'
  },
  'Helpdesk.Config': {
    configPage: '/helpdesk/config/general'
  },
  'Helpdesk.Faq': {
    configPage: '/helpdesk/config/general'
  },
  'Helpdesk.Ticket': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/helpdesk/config/general'
  },
  'Hostel.Block': {
    headerActions: [
      {
        label: 'Incharge',
        path: '/hostel/block-incharges'
      },
      {
        label: 'Floor',
        path: '/hostel/floors'
      },
      {
        label: 'Room',
        path: '/hostel/rooms'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ]
  },
  'Hostel.BlockIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ]
  },
  'Hostel.Floor': {
    headerActions: [
      {
        label: 'Hostel',
        path: '/hostel/blocks'
      },
      {
        label: 'Room',
        path: '/hostel/rooms'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ]
  },
  'Hostel.Room': {
    headerActions: [
      {
        label: 'Hostel',
        path: '/hostel/blocks'
      },
      {
        label: 'Floor',
        path: '/hostel/floors'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Number',
        t: 'text'
      }
    ]
  },
  'Hostel.RoomAllocation': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ]
  },
  'Inventory.Config': {
    configPage: '/inventory/config/general'
  },
  'Inventory.Incharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.Inventory': {
    headerActions: [
      {
        label: 'Inventory Incharge',
        path: '/inventory/incharges'
      }
    ],
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.StockAdjustment': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.StockCategory': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.StockItem': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.StockItemCopy': {
    configPage: '/inventory/config/general'
  },
  'Inventory.StockPurchase': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.StockRequisition': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.StockReturn': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.StockTransfer': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Inventory.Vendor': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      }
    ],
    configPage: '/inventory/config/general'
  },
  'Library.Book': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'edition',
        l: 'Edition',
        t: 'text'
      }
    ],
    configPage: '/library/config/general'
  },
  'Library.BookAddition': {
    filters: [
      {
        n: 'date',
        l: 'Date Added',
        t: 'date'
      }
    ],
    configPage: '/library/config/general'
  },
  'Library.BookCopy': {
    configPage: '/library/config/general'
  },
  'Library.BookWiseTransaction': {
    headerActions: [
      {
        label: 'Issue & Return',
        path: '/library/transactions'
      }
    ],
    configPage: '/library/config/general'
  },
  'Library.Config': {
    configPage: '/library/config/general'
  },
  'Library.Transaction': {
    headerActions: [
      {
        label: 'Book Wise Issue & Return',
        path: '/library/book-wise-transactions'
      }
    ],
    filters: [
      {
        n: 'issue_date',
        l: 'Issue Date',
        t: 'date'
      },
      {
        n: 'due_date',
        l: 'Due Date',
        t: 'date'
      }
    ],
    configPage: '/library/config/general'
  },
  'Mess.Config': {
    configPage: '/mess/config/general'
  },
  'Mess.Meal': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/mess/config/general'
  },
  'Mess.MealLog': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/mess/config/general'
  },
  'Mess.MenuItem': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/mess/config/general'
  },
  'News.Config': {
    configPage: '/news/config/general'
  },
  'News.News': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/news/config/general'
  },
  'Organization.Organization': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      }
    ]
  },
  'Post.Config': {
    configPage: '/post/config/general'
  },
  'Post.Post': {
    configPage: '/post/config/general'
  },
  'Reception.Config': {
    configPage: '/reception/config/general'
  },
  'Recruitment.Application': {
    filters: [
      {
        n: 'first_name',
        l: 'First Name',
        t: 'text'
      },
      {
        n: 'last_name',
        l: 'Last Name',
        t: 'text'
      }
    ],
    configPage: '/recruitment/config/general'
  },
  'Recruitment.Config': {
    configPage: '/recruitment/config/general'
  },
  'Recruitment.Vacancy': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/recruitment/config/general'
  },
  'Reminder.Reminder': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'date',
        l: 'Date to Remind',
        t: 'date'
      }
    ]
  },
  'Resource.Assignment': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      },
      {
        n: 'due_date',
        l: 'Due Date',
        t: 'date'
      }
    ],
    configPage: '/resource/config/general'
  },
  'Resource.Config': {
    configPage: '/resource/config/general'
  },
  'Resource.Diary': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/resource/config/general'
  },
  'Resource.Download': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/resource/config/general'
  },
  'Resource.LearningMaterial': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/resource/config/general'
  },
  'Resource.LessonPlan': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/resource/config/general'
  },
  'Resource.OnlineClass': {
    configPage: '/resource/config/general'
  },
  'Resource.Syllabus': {
    configPage: '/resource/config/general'
  },
  'Site.Block': {
    reorder: {
      key: 'blocks',
      label: 'Block'
    },
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ],
    configPage: '/site/config/general'
  },
  'Site.Config': {
    configPage: '/site/config/general'
  },
  'Site.Menu': {
    reorder: {
      key: 'menus',
      label: 'Menu'
    },
    configPage: '/site/config/general'
  },
  'Site.Page': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      }
    ],
    configPage: '/site/config/general'
  },
  'Site.Post': {
    configPage: '/site/config/general'
  },
  'Student.Account': {
    filters: [
      {
        n: 'name',
        l: 'Account Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Account number',
        t: 'text'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Accounts': {
    filters: [
      {
        n: 'name',
        l: 'Account Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Account number',
        t: 'text'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Config': {
    configPage: '/student/config/general'
  },
  'Student.ConfigAttendanceType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'sub_type',
        l: 'Sub Type',
        t: 'select',
        options: [
          {
            value: 'present',
            label: 'Present'
          },
          {
            value: 'absent',
            label: 'Absent'
          }
        ]
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.ConfigDocumentType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Document': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Number',
        t: 'text'
      },
      {
        n: 'issue_date',
        l: 'Issue Date',
        t: 'date'
      },
      {
        n: 'start_date',
        l: 'Validity Start',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Validity End',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Documents': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Number',
        t: 'text'
      },
      {
        n: 'issue_date',
        l: 'Issue Date',
        t: 'date'
      },
      {
        n: 'start_date',
        l: 'Validity Start',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Validity End',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.EditRequest': {
    configPage: '/student/config/general'
  },
  'Student.Guardian': {
    filters: [
      {
        n: 'first_name',
        l: 'First Name',
        t: 'text'
      },
      {
        n: 'last_name',
        l: 'Last Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      },
      {
        n: 'type',
        l: 'Type',
        t: 'select',
        options: [
          {
            value: 'new',
            label: 'New'
          },
          {
            value: 'existing',
            label: 'Existing'
          }
        ]
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.LeaveRequest': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Qualification': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Qualifications': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Registration': {
    filters: [
      {
        n: 'student_type',
        l: 'Student Type',
        t: 'select',
        options: [
          {
            value: 'new',
            label: 'New'
          },
          {
            value: 'existing',
            label: 'Existing'
          }
        ]
      },
      {
        n: 'date',
        l: 'Date of Registration',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.ServiceRequest': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Student': {
    filters: [
      {
        n: 'first_name',
        l: 'First Name',
        t: 'text'
      },
      {
        n: 'last_name',
        l: 'Last Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Timesheet': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.Transfer': {
    filters: [
      {
        n: 'date',
        l: 'Date of Transfer',
        t: 'date'
      }
    ],
    configPage: '/student/config/general'
  },
  'Student.TransferApprovalRequest': {
    configPage: '/student/config/general'
  },
  'Student.TransferRequest': {
    configPage: '/student/config/general'
  },
  'Task.Config': {
    configPage: '/tasks/config/general'
  },
  'Task.Media': {
    configPage: '/tasks/config/general'
  },
  'Task.Task': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'due_date',
        l: 'Due Date',
        t: 'date'
      }
    ],
    configPage: '/tasks/config/general'
  },
  'Transport.Circle': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.Config': {
    configPage: '/transport/config/general'
  },
  'Transport.Fee': {
    filters: [
      {
        n: 'due_date',
        l: 'Due Date',
        t: 'date'
      },
      {
        n: 'late_fee_type',
        l: 'Type',
        t: 'select',
        options: [
          {
            value: 'amount',
            label: 'Amount'
          },
          {
            value: 'percent',
            label: 'Percent'
          }
        ]
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.Route': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.Stoppage': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.Vehicle': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'registration_number',
        l: 'Registration Number',
        t: 'text'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleCaseRecord': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleConfigDocumentType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleConfigExpenseType': {
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleDocument': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'number',
        l: 'Number',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Validity Start',
        t: 'date'
      },
      {
        n: 'issue_date',
        l: 'Issue Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Validity End',
        t: 'date'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleExpenseRecord': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleFuelRecord': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleIncharge': {
    filters: [
      {
        n: 'start_date',
        l: 'Start Date',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'End Date',
        t: 'date'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleServiceRecord': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Transport.VehicleTripRecord': {
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ],
    configPage: '/transport/config/general'
  },
  'Utility.Todo': {
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'due_date',
        l: 'Date',
        t: 'date'
      }
    ]
  },
  'Academic.Period': {
    emptyText: 'An academic period is a time frame during which the academic activities take place. Configure all the academic periods here.',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code_number',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Date From',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Date To',
        t: 'date'
      }
    ],
    configPage: '/academic/config/general'
  },
  'Reception.CallLog': {
    emptyText: 'Log all the incoming and outgoing calls.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      {
        n: 'purpose',
        l: 'Select Calling Purpose',
        t: 'select',
        optionsKey: 'purposes',
        labelProp: 'name',
        valueProp: 'uuid'
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Date From',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Date To',
        t: 'date'
      }
    ],
    configPage: '/reception/config/general'
  },
  'Reception.Complaint': {
    emptyText: 'Record all the complaints and their resolution.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      {
        n: 'title',
        l: 'Title',
        t: 'text'
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'status',
        l: 'Select Status',
        t: 'select',
        options: [
          {
            value: 'pending',
            label: 'Pending'
          },
          {
            value: 'resolved',
            label: 'Resolved'
          }
        ]
      },
      {
        n: 'start_date',
        l: 'Date From',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Date To',
        t: 'date'
      }
    ],
    configPage: '/reception/config/general'
  },
  'Reception.Enquiry': {
    emptyText: 'Enquiries are the first step towards admission of a student. Record all the enquiries and convert them to registration.',
    import: true,
    exportAll: true,
    defaultHidden: [
      'nature',
      'createdBy'
    ],
    filters: [
      {
        n: 'number',
        l: 'Enquiry #',
        t: 'text'
      },
      {
        n: 'nature',
        l: 'Select Nature',
        t: 'select',
        optionsKey: 'natures',
        labelProp: 'label',
        valueProp: 'value'
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      },
      {
        n: 'gender',
        l: 'Gender',
        t: 'radio',
        optionsKey: 'genders',
        labelProp: 'label',
        valueProp: 'value'
      },
      {
        n: 'period',
        l: 'Select Period',
        t: 'select',
        optionsKey: 'periods',
        labelProp: 'name',
        valueProp: 'uuid'
      },
      {
        n: 'stages',
        l: 'Select Enquiry Stage',
        t: 'select',
        optionsKey: 'stages',
        labelProp: 'name',
        valueProp: 'uuid'
      },
      {
        n: 'types',
        l: 'Select Enquiry Type',
        t: 'select',
        optionsKey: 'types',
        labelProp: 'name',
        valueProp: 'uuid'
      },
      {
        n: 'sources',
        l: 'Select Enquiry Source',
        t: 'select',
        optionsKey: 'sources',
        labelProp: 'name',
        valueProp: 'uuid'
      },
      {
        n: 'status',
        l: 'Select Status',
        t: 'select',
        optionsKey: 'statuses',
        labelProp: 'label',
        valueProp: 'value'
      },
      {
        n: 'employees',
        l: 'Assigned To',
        t: 'search-select',
        endpoint: '/app/employees/summary',
        valueProp: 'uuid'
      },
      {
        n: 'courses',
        l: 'Course',
        t: 'search-select',
        endpoint: '/app/academic/courses',
        valueProp: 'uuid',
        displayFormat: '{division.name} - {name}'
      },
      {
        n: 'start_date',
        l: 'Date From',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Date To',
        t: 'date'
      },
      {
        n: 'previous_institute',
        l: 'Previous Institute',
        t: 'text'
      },
      {
        n: 'created_by',
        l: 'Created By',
        t: 'text'
      }
    ],
    configPage: '/reception/config/general'
  },
  'Reception.GatePass': {
    emptyText: 'A gate pass is a document that permits a student or an employee to leave the premises during working hours.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      {
        n: 'to',
        l: 'Select To',
        t: 'select',
        options: [
          {
            value: 'student',
            label: 'Student'
          },
          {
            value: 'employee',
            label: 'Employee'
          }
        ]
      },
      {
        n: 'purpose',
        l: 'Select Purpose',
        t: 'select',
        optionsKey: 'purposes',
        labelProp: 'name',
        valueProp: 'uuid'
      },
      {
        n: 'start_date',
        l: 'Date From',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Date To',
        t: 'date'
      }
    ],
    configPage: '/reception/config/general'
  },
  'Reception.Query': {
    emptyText: 'Manage all the queries received from various sources and track their status.',
    exportAll: true,
    configPanel: 'reception',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'email',
        l: 'Email',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      },
      {
        n: 'status',
        l: 'Select Status',
        t: 'select',
        options: [
          {
            value: 'pending',
            label: 'Pending'
          },
          {
            value: 'resolved',
            label: 'Resolved'
          }
        ]
      },
      {
        n: 'subject',
        l: 'Subject',
        t: 'text'
      }
    ],
    configPage: '/reception/config/general'
  },
  'Reception.VisitorLog': {
    emptyText: 'Log all the visitors visiting the institution and mark their entry and exit time.',
    import: true,
    exportAll: true,
    configPanel: 'reception',
    rowPrint: {
      label: 'Visitor Pass',
      path: 'app/reception/visitor-logs/{uuid}/export'
    },
    filters: [
      {
        n: 'purpose',
        l: 'Select Visiting Purpose',
        t: 'select',
        optionsKey: 'purposes',
        labelProp: 'name',
        valueProp: 'uuid'
      },
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'company_name',
        l: 'Company Name',
        t: 'text'
      },
      {
        n: 'contact_number',
        l: 'Contact Number',
        t: 'text'
      },
      {
        n: 'start_date',
        l: 'Date From',
        t: 'date'
      },
      {
        n: 'end_date',
        l: 'Date To',
        t: 'date'
      }
    ],
    configPage: '/reception/config/general'
  },
  'Config.Option': {
    reorder: {
      key: 'options',
      label: 'Option'
    },
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'type',
        l: 'Type',
        t: 'select',
        options: [
          {
            value: {
              label: 'Todo List',
              value: 'todo_list',
              group: 'Utility'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Member Caste',
              value: 'member_caste',
              group: 'Contact'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Member Category',
              value: 'member_category',
              group: 'Contact'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Religion',
              value: 'religion',
              group: 'Contact'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Document Type',
              value: 'document_type',
              group: 'Contact'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Qualification Level',
              value: 'qualification_level',
              group: 'Employee'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Registration Stage',
              value: 'registration_stage',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Attendance Type',
              value: 'student_attendance_type',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Enrollment Type',
              value: 'student_enrollment_type',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Enrollment Status',
              value: 'student_enrollment_status',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Dialogue Category',
              value: 'student_dialogue_category',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Document Type',
              value: 'student_document_type',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Transfer Reason',
              value: 'student_transfer_reason',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Leave Category',
              value: 'student_leave_category',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Student Group',
              value: 'student_group',
              group: 'Student'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Employee Dialogue Category',
              value: 'employee_dialogue_category',
              group: 'Employee'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Employee Document Type',
              value: 'employee_document_type',
              group: 'Employee'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Employment Status',
              value: 'employment_status',
              group: 'Employee'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Employment Type',
              value: 'employment_type',
              group: 'Employee'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Employee Group',
              value: 'employee_group',
              group: 'Employee'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Bank Name',
              value: 'bank_name',
              group: 'Finance'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Card Provider',
              value: 'card_provider',
              group: 'Finance'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Vehicle Type',
              value: 'vehicle_type',
              group: 'Transport'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Vehicle Document Type',
              value: 'vehicle_document_type',
              group: 'Transport'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Vehicle Trip Purpose',
              value: 'vehicle_trip_purpose',
              group: 'Transport'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Vehicle Case Type',
              value: 'vehicle_case_type',
              group: 'Transport'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Vehicle Expense Type',
              value: 'vehicle_expense_type',
              group: 'Transport'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Book Author',
              value: 'book_author',
              group: 'Library'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Book Language',
              value: 'book_language',
              group: 'Library'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Book Publisher',
              value: 'book_publisher',
              group: 'Library'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Book Topic',
              value: 'book_topic',
              group: 'Library'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Book Condition',
              value: 'book_condition',
              group: 'Library'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Book Category',
              value: 'book_category',
              group: 'Library'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Calling Purpose',
              value: 'calling_purpose',
              group: 'Reception'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Visiting Purpose',
              value: 'visiting_purpose',
              group: 'Reception'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Gate Pass Purpose',
              value: 'gate_pass_purpose',
              group: 'Reception'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Enquiry Stage',
              value: 'enquiry_stage',
              group: 'Reception'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Enquiry Type',
              value: 'enquiry_type',
              group: 'Reception'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Enquiry Source',
              value: 'enquiry_source',
              group: 'Reception'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Complaint Type',
              value: 'complaint_type',
              group: 'Reception'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Subject Type',
              value: 'subject_type',
              group: 'Academic'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Event Type',
              value: 'event_type',
              group: 'Calendar'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Assignment Type',
              value: 'assignment_type',
              group: 'Resource'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Announcement Type',
              value: 'announcement_type',
              group: 'Communication'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Fee Concession Type',
              value: 'fee_concession_type',
              group: 'Finance'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Trip Type',
              value: 'trip_type',
              group: 'Activity'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Incident Category',
              value: 'incident_category',
              group: 'Discipline'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Blog Category',
              value: 'blog_category',
              group: 'Blog'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'News Category',
              value: 'news_category',
              group: 'News'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Transaction Category',
              value: 'transaction_category',
              group: 'Finance'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Approval Request Priority',
              value: 'approval_request_priority',
              group: 'Approval'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Approval Request Group',
              value: 'approval_request_group',
              group: 'Approval'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Approval Request Nature',
              value: 'approval_request_nature',
              group: 'Approval'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Unit',
              value: 'unit',
              group: 'Inventory'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Stock Item Condition',
              value: 'stock_item_condition',
              group: 'Inventory'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Task Category',
              value: 'task_category',
              group: 'Task'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Task Priority',
              value: 'task_priority',
              group: 'Task'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Task List',
              value: 'task_list',
              group: 'Task'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'FAQ Category',
              value: 'faq_category',
              group: 'Helpdesk'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Ticket Category',
              value: 'ticket_category',
              group: 'Helpdesk'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Ticket Priority',
              value: 'ticket_priority',
              group: 'Helpdesk'
            },
            label: '[Object Object]'
          },
          {
            value: {
              label: 'Ticket List',
              value: 'ticket_list',
              group: 'Helpdesk'
            },
            label: '[Object Object]'
          }
        ]
      }
    ]
  },
  'Academic.Course': {
    emptyText: 'Courses are specific areas of study or disciplines within a program. For example, Mathematics, Science, History, etc.',
    import: true,
    exportAll: true,
    reorder: {
      key: 'courses',
      label: 'Course'
    },
    headerActions: [
      {
        label: 'Incharge',
        path: '/academic/course-incharges'
      },
      {
        label: 'Enrollment Seat',
        path: '/academic/enrollment-seats'
      }
    ],
    rowAdd: {
      label: 'Add Batches',
      path: '/academic/batches/create',
      param: 'course'
    },
    rowReorder: {
      label: 'Reorder Batches',
      fetchPath: 'app/academic/batches',
      fetchParam: 'courses',
      savePath: 'app/academic/courses/reorder-batch',
      itemKey: 'batches',
      labelProp: 'name'
    },
    configPage: '/academic/config/general',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      }
    ]
  },
  'Academic.Department': {
    reorder: {
      key: 'departments',
      label: 'Department'
    },
    headerActions: [
      {
        label: 'Incharge',
        path: '/academic/department-incharges'
      }
    ],
    configPage: '/academic/config/general',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ]
  },
  'Academic.Division': {
    reorder: {
      key: 'divisions',
      label: 'Division'
    },
    headerActions: [
      {
        label: 'Incharge',
        path: '/academic/division-incharges'
      }
    ],
    configPage: '/academic/config/general',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      }
    ]
  },
  'Academic.Program': {
    reorder: {
      key: 'programs',
      label: 'Program'
    },
    headerActions: [
      {
        label: 'Incharge',
        path: '/academic/program-incharges'
      }
    ],
    configPage: '/academic/config/general',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      }
    ]
  },
  'Academic.Subject': {
    reorder: {
      key: 'subjects',
      label: 'Subject'
    },
    headerActions: [
      {
        label: 'Incharge',
        path: '/academic/subject-incharges'
      }
    ],
    configPage: '/academic/config/general',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'alias',
        l: 'Alias',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      },
      {
        n: 'shortcode',
        l: 'Short Code',
        t: 'text'
      }
    ]
  },
  'Exam.Exam': {
    reorder: {
      key: 'exams',
      label: 'Exam'
    },
    configPage: '/exam/config/general',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      },
      {
        n: 'code',
        l: 'Code',
        t: 'text'
      }
    ]
  },
  'Exam.Term': {
    reorder: {
      key: 'terms',
      label: 'Term'
    },
    configPage: '/exam/config/general',
    filters: [
      {
        n: 'name',
        l: 'Name',
        t: 'text'
      }
    ]
  },
  'Reception.Correspondence': {
    emptyText: 'Record all the correspondences (letters, emails, documents) received and sent.',
    exportAll: true,
    configPanel: 'reception',
    configPage: '/reception/config/general',
    filters: [
      {
        n: 'date',
        l: 'Date',
        t: 'date'
      }
    ]
  },
}

// Module config panels (Cog button, inline panel). Reception panel verified
// live on the old app: number prefix/digit/suffix for the five reception
// modules; stored via POST app/config {type:'reception', ...}.
export const CONFIG_PANELS = {
  reception: {
    title: 'Config',
    configType: 'reception',
    groups: [
      {
        label: 'Enquiry Number',
        keys: [
          'enquiry_number_prefix',
          'enquiry_number_digit',
          'enquiry_number_suffix'
        ]
      },
      {
        label: 'Visitor Log Number',
        keys: [
          'visitor_log_number_prefix',
          'visitor_log_number_digit',
          'visitor_log_number_suffix'
        ]
      },
      {
        label: 'Gate Pass Number',
        keys: [
          'gate_pass_number_prefix',
          'gate_pass_number_digit',
          'gate_pass_number_suffix'
        ]
      },
      {
        label: 'Complaint Number',
        keys: [
          'complaint_number_prefix',
          'complaint_number_digit',
          'complaint_number_suffix'
        ]
      },
      {
        label: 'Query Number',
        keys: [
          'query_number_prefix',
          'query_number_digit',
          'query_number_suffix'
        ]
      }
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
      query_number_suffix: 'Query Number Suffix'
    }
  }
}

export function listExtras(entityKey) {
  if (!entityKey) return {}
  return LIST_EXTRAS[entityKey] || {}
}

// Cog target: inline panel when defined, otherwise the module config page
// (same fields as the old app's config drawer, full-site parity).
export function configPanelFor(entityKey) {
  if (!entityKey) return null
  const module = entityKey.split('.')[0]
  if (module === 'Reception') return CONFIG_PANELS.reception
  return CONFIG_PANELS[entityKey] || null
}

export function configPageFor(entityKey) {
  if (!entityKey) return ''
  const e = LIST_EXTRAS[entityKey]
  return (e && e.configPage) || ''
}
