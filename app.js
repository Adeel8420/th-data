// ============================================================
// TH DATA - FRONTEND APP
// TENET Hostel Data Management
// COMPLETE APP.JS
// ============================================================

const API_URL =
  'https://script.google.com/macros/s/AKfycbwJvIqYZVRpnTAkzVvc2rvzgD3JL8J0_BVhOlprdy99IKAfZFuBJhotcxlTbK5jsC-x/exec';


// ============================================================
// CURRENT STUDENT LIST CONTEXT
// ============================================================

let currentStudentListType = 'all';


// ============================================================
// DOM ELEMENTS
// ============================================================

const allStudentsCard =
  document.getElementById('allStudentsCard');

const activeStudentsCard =
  document.getElementById('activeStudentsCard');

const inactiveStudentsCard =
  document.getElementById('inactiveStudentsCard');

const allStudentsCount =
  document.getElementById('allStudentsCount');

const activeStudentsCount =
  document.getElementById('activeStudentsCount');

const inactiveStudentsCount =
  document.getElementById('inactiveStudentsCount');

const loadStudentsButton =
  document.getElementById('loadStudentsButton');

const addStudentButton =
  document.getElementById('addStudentButton');

const editStudentButton =
  document.getElementById('editStudentButton');

const activeStudentsButton =
  document.getElementById('activeStudentsButton');

const loadingMessage =
  document.getElementById('loadingMessage');

const errorMessage =
  document.getElementById('errorMessage');

const appContent =
  document.getElementById('appContent');


// ============================================================
// APP START
// ============================================================

document.addEventListener(
  'DOMContentLoaded',
  function () {

    setupEvents();

    loadDashboard();

  }
);


// ============================================================
// EVENTS
// ============================================================

function setupEvents() {

  if (allStudentsCard) {

    allStudentsCard.addEventListener(
      'click',
      function () {

        loadStudentList('all');

      }
    );

  }


  if (activeStudentsCard) {

    activeStudentsCard.addEventListener(
      'click',
      function () {

        loadStudentList('active');

      }
    );

  }


  if (inactiveStudentsCard) {

    inactiveStudentsCard.addEventListener(
      'click',
      function () {

        loadStudentList('inactive');

      }
    );

  }


  if (loadStudentsButton) {

    loadStudentsButton.addEventListener(
      'click',
      function () {

        loadStudentList('all');

      }
    );

  }


  if (activeStudentsButton) {

    activeStudentsButton.addEventListener(
      'click',
      function () {

        loadStudentList('active');

      }
    );

  }


  if (addStudentButton) {

    addStudentButton.addEventListener(
      'click',
      showAddStudentForm
    );

  }


  if (editStudentButton) {

  editStudentButton.addEventListener(
    'click',
    function () {

      

      showEditStudentForm();

    }
  );

}
}


// ============================================================
// API GET
// ============================================================

async function apiGet(
  action,
  params = {}
) {

  let url =
    API_URL +
    '?action=' +
    encodeURIComponent(action);


  Object.keys(params).forEach(
    function (key) {

      const value =
        params[key];

      if (
        value !== undefined &&
        value !== null &&
        value !== ''
      ) {

        url +=
          '&' +
          encodeURIComponent(key) +
          '=' +
          encodeURIComponent(value);

      }

    }
  );


  let response;


  try {

    response =
      await fetch(
        url,
        {
          method: 'GET',
          cache: 'no-store',
          redirect: 'follow'
        }
      );

  } catch (error) {

    throw new Error(
      'API se connection nahi ban saka. Web App URL ya browser/network access check karein.'
    );

  }


  if (!response.ok) {

    throw new Error(
      'Server error: HTTP ' +
      response.status
    );

  }


  let result;


  try {

    result =
      await response.json();

  } catch (error) {

    throw new Error(
      'Server ne valid JSON response nahi diya.'
    );

  }


  if (
    result &&
    result.success === false
  ) {

    throw new Error(
      result.error ||
      'API request failed.'
    );

  }


  return result;

}


// ============================================================
// API POST
// ============================================================

async function apiPost(
  action,
  data = {}
) {

  let response;


  try {

    response =
      await fetch(
        API_URL,
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'text/plain;charset=utf-8'
          },

          body:
            JSON.stringify({
              action: action,
              ...data
            }),

          redirect: 'follow'
        }
      );

  } catch (error) {

    throw new Error(
      'API se connection nahi ban saka. Web App deployment/access check karein.'
    );

  }


  if (!response.ok) {

    throw new Error(
      'Server error: HTTP ' +
      response.status
    );

  }


  let result;


  try {

    result =
      await response.json();

  } catch (error) {

    throw new Error(
      'Server ne valid JSON response nahi diya.'
    );

  }


  if (
    result &&
    result.success === false
  ) {

    throw new Error(
      result.error ||
      'API request failed.'
    );

  }


  return result;

}


// ============================================================
// DASHBOARD
// ============================================================

async function loadDashboard() {

  hideError();

  showLoading(
    'Loading dashboard...'
  );


  try {

    const result =
      await apiGet(
        'dashboard'
      );


    if (
      !result ||
      !result.data
    ) {

      throw new Error(
        'Invalid dashboard response.'
      );

    }


    const data =
      result.data;


    if (allStudentsCount) {

      allStudentsCount.textContent =
        numberValue(
          data.allStudents
        );

    }


    if (activeStudentsCount) {

      activeStudentsCount.textContent =
        numberValue(
          data.activeStudents
        );

    }


    if (inactiveStudentsCount) {

      inactiveStudentsCount.textContent =
        numberValue(
          data.inactiveStudents
        );

    }


  } catch (error) {

    showError(
      'Dashboard load nahi ho saka: ' +
      error.message
    );

  } finally {

    hideLoading();

  }

}


// ============================================================
// STUDENT LIST
// ============================================================

async function loadStudentList(
  type
) {

  hideError();


  // IMPORTANT:
  // Remember which list the user is viewing.
  currentStudentListType = type;


  let title =
    'All Students';

  let action =
    'allStudents';


  if (type === 'active') {

    title =
      'Active Students';

    action =
      'activeStudents';

  }


  if (type === 'inactive') {

    title =
      'Inactive Students';

    action =
      'inactiveStudents';

  }


  showLoading(
    'Loading students...'
  );


  try {

    const result =
      await apiGet(
        action
      );


    const students =
      extractStudentArray(
        result
      );


    renderStudentList(
      students,
      title
    );


  } catch (error) {

    showError(
      'Students load nahi ho sake: ' +
      error.message
    );


    renderEmptyContent(
      'Unable to load students.'
    );

  } finally {

    hideLoading();

  }

}


// ============================================================
// EXTRACT STUDENT ARRAY
// ============================================================

function extractStudentArray(
  result
) {

  if (!result) {
    return [];
  }


  if (
    Array.isArray(
      result.data
    )
  ) {

    return result.data;

  }


  if (
    result.data &&
    Array.isArray(
      result.data.data
    )
  ) {

    return result.data.data;

  }


  if (
    result.data &&
    Array.isArray(
      result.data.students
    )
  ) {

    return result.data.students;

  }


  if (
    Array.isArray(
      result.students
    )
  ) {

    return result.students;

  }


  return [];

}


// ============================================================
// NORMALIZE KEY
// FIX FOR DIFFERENT API KEY NAMES
// ============================================================

function normalizeKey(
  key
) {

  return String(
    key || ''
  )
    .toLowerCase()
    .replace(
      /[^a-z0-9]/g,
      ''
    );

}


// ============================================================
// FIND VALUE BY NORMALIZED KEY
// ============================================================

function findValueByKeys(
  object,
  keys
) {

  if (
    !object ||
    typeof object !== 'object'
  ) {

    return undefined;

  }


  const wanted =
    keys.map(
      function (key) {

        return normalizeKey(
          key
        );

      }
    );


  const objectKeys =
    Object.keys(
      object
    );


  for (
    let i = 0;
    i < objectKeys.length;
    i++
  ) {

    const actualKey =
      objectKeys[i];

    const normalizedActual =
      normalizeKey(
        actualKey
      );


    if (
      wanted.includes(
        normalizedActual
      )
    ) {

      const value =
        object[actualKey];


      if (
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ''
      ) {

        return value;

      }

    }

  }


  return undefined;

}


// ============================================================
// STUDENT FIELD HELPER
// ROBUST FLAT + NESTED + NORMALIZED
// ============================================================

function getStudentField(
  student,
  field
) {

  if (!student) {
    return undefined;
  }


  const mappings = {

    residentName: [
      'Resident Name',
      'residentName',
      'resident_name',
      'ResidentName',
      'Name',
      'Student Name',
      'studentName',
      'student_name'
    ],

    cnicNo: [
      'CNIC No',
      'CNIC',
      'cnicNo',
      'cnic',
      'CNIC Number',
      'CNIC No.'
    ],

    fatherName: [
      'Father Name',
      'fatherName',
      'father_name'
    ],

    residentContact: [
      'Resident Contact',
      'residentContact',
      'resident_contact',
      'Contact',
      'Phone',
      'Phone No'
    ],

    emailId: [
      'Email ID',
      'emailId',
      'email_id'
    ],

    emailAddress: [
      'Email Address',
      'Email address',
      'emailAddress',
      'email_address',
      'Email'
    ],

    residenceStatus: [
      'Residence Status',
      'residenceStatus',
      'residence_status',
      'Residing Status',
      'residingStatus'
    ],

    enrollmentDate: [
      'Enrollment Date',
      'enrollmentDate',
      'enrollment_date',
      'Joining Date',
      'joiningDate'
    ],

    guardianContact: [
      'Guardian Contact',
      'guardianContact',
      'guardian_contact'
    ],

    personalTransportDuringStay: [
      'Personal Transport During Stay',
      'personalTransportDuringStay',
      'personal_transport_during_stay'
    ],

    transportType: [
      'Transport Type',
      'transportType',
      'transport_type'
    ],

    registrationNo: [
      'Registration No',
      'Reg. No',
      'Registration Number',
      'registrationNo',
      'registration_no'
    ],

    securityFee: [
      'Security Fee',
      'securityFee',
      'security_fee'
    ],

    seatCharges: [
      'Seat Charges',
      'seatCharges',
      'seat_charges'
    ],

    messCharges: [
      'Mess Charges',
      'messCharges',
      'mess_charges'
    ],

    discount: [
      'Discount',
      'discount'
    ],

    arrears: [
      'Arrears',
      'arrears'
    ],

    miscCharges: [
      'Misc Charges',
      'miscCharges',
      'misc_charges'
    ],

    monthlyRent: [
      'Monthly Rent',
      'monthlyRent',
      'monthly_rent'
    ],

    activeStatus: [
      'Active Status',
      'activeStatus',
      'active_status',
      'Status',
      'status'
    ]

  };


  const keys =
    mappings[field] || [];


  // ----------------------------------------------------------
  // Direct object
  // ----------------------------------------------------------

  let value =
    findValueByKeys(
      student,
      keys
    );


  if (
    value !== undefined
  ) {

    return value;

  }


  // ----------------------------------------------------------
  // Nested objects
  // ----------------------------------------------------------

  const nestedObjects = [

    student.personal,

    student.personalDetails,

    student.student,

    student.studentDetails,

    student.transport,

    student.financial,

    student.finance,

    student.details,

    student.data

  ];


  for (
    let i = 0;
    i < nestedObjects.length;
    i++
  ) {

    const nested =
      nestedObjects[i];


    if (
      nested &&
      typeof nested === 'object'
    ) {

      value =
        findValueByKeys(
          nested,
          keys
        );


      if (
        value !== undefined
      ) {

        return value;

      }

    }

  }


  return undefined;

}


// ============================================================
// ROW NUMBER HELPER
// IMPORTANT EDIT FIX
// ============================================================

function getStudentRowNumber(
  student
) {

  if (!student) {
    return null;
  }


  const possibleKeys = [

    '_rowNumber',
    'rowNumber',
    'row',
    'Row Number',
    '_row',

    'sheetRow',
    'sheetRowNumber',
    'sheet_row',
    'sheet_row_number',

    'rowNum',
    'row_number',
    'rowIndex',
    'row_index',

    '_rowNum',
    '__row',
    '__rowNumber',

    'googleSheetRow',
    'google_sheet_row',

    'sourceRow',
    'source_row'

  ];


  let value =
    findValueByKeys(
      student,
      possibleKeys
    );


  if (
    value !== undefined
  ) {

    const row =
      Number(
        value
      );


    if (
      Number.isFinite(row) &&
      row >= 2
    ) {

      return row;

    }

  }


  // ----------------------------------------------------------
  // Search nested objects for row number
  // ----------------------------------------------------------

  const nestedObjects = [

    student.student,
    student.details,
    student.data,
    student.personal,
    student.personalDetails

  ];


  for (
    let i = 0;
    i < nestedObjects.length;
    i++
  ) {

    const nested =
      nestedObjects[i];


    if (
      nested &&
      typeof nested === 'object'
    ) {

      value =
        findValueByKeys(
          nested,
          possibleKeys
        );


      if (
        value !== undefined
      ) {

        const row =
          Number(
            value
          );


        if (
          Number.isFinite(row) &&
          row >= 2
        ) {

          return row;

        }

      }

    }

  }


  return null;

}


// ============================================================
// STUDENT LIST UI
// ============================================================

function renderStudentList(
  students,
  title
) {

  appContent.innerHTML =
    '';


  const container =
    document.createElement('div');

  container.className =
    'section-card';


  const heading =
    document.createElement('h2');

  heading.textContent =
    title;


  container.appendChild(
    heading
  );


  const searchInput =
    document.createElement('input');

  searchInput.type =
    'search';

  searchInput.placeholder =
    'Search student...';

  searchInput.className =
    'student-search-input';


  container.appendChild(
    searchInput
  );


  const resultInfo =
    document.createElement('div');

  resultInfo.className =
    'student-result-info';


  container.appendChild(
    resultInfo
  );


  const list =
    document.createElement('div');

  list.className =
    'student-list';


  container.appendChild(
    list
  );


  appContent.appendChild(
    container
  );


  function updateList() {

    const query =
      searchInput.value
        .trim()
        .toLowerCase();


    const filtered =
      students.filter(
        function (student) {

          return studentMatchesSearch(
            student,
            query
          );

        }
      );


    resultInfo.textContent =
      filtered.length +
      ' student' +
      (
        filtered.length === 1
          ? ''
          : 's'
      );


    renderStudentRows(
      filtered,
      list
    );

  }


  searchInput.addEventListener(
    'input',
    updateList
  );


  updateList();

}


// ============================================================
// SEARCH
// ============================================================

function studentMatchesSearch(
  student,
  query
) {

  if (!query) {
    return true;
  }


  const fields = [

    getStudentField(
      student,
      'residentName'
    ),

    getStudentField(
      student,
      'cnicNo'
    ),

    getStudentField(
      student,
      'residentContact'
    ),

    getStudentField(
      student,
      'emailId'
    ),

    getStudentField(
      student,
      'emailAddress'
    ),

    getStudentField(
      student,
      'fatherName'
    ),

    getStudentField(
      student,
      'residenceStatus'
    ),

    getStudentField(
      student,
      'transportType'
    ),

    getStudentField(
      student,
      'registrationNo'
    ),

    getStudentField(
      student,
      'activeStatus'
    )

  ];


  return fields.some(
    function (value) {

      return String(
        value || ''
      )
        .toLowerCase()
        .includes(query);

    }
  );

}


// ============================================================
// STUDENT ROWS
// ============================================================

function renderStudentRows(
  students,
  listElement
) {

  listElement.innerHTML =
    '';


  if (
    !students ||
    students.length === 0
  ) {

    const empty =
      document.createElement('div');

    empty.className =
      'message';

    empty.textContent =
      'Is section mein koi student record available nahi hai.';


    listElement.appendChild(
      empty
    );

    return;

  }


  students.forEach(
    function (student) {

      const button =
        document.createElement('button');

      button.type =
        'button';

      button.className =
        'student-row';


      const name =
        document.createElement('span');

      name.className =
        'student-row-name';

      name.textContent =
        safeText(
          getStudentField(
            student,
            'residentName'
          ),
          'Unknown Student'
        );


      const cnic =
        document.createElement('span');

      cnic.className =
        'student-row-detail';

      cnic.textContent =
        safeText(
          getStudentField(
            student,
            'cnicNo'
          ),
          'CNIC not available'
        );


      const contact =
        document.createElement('span');

      contact.className =
        'student-row-detail';

      contact.textContent =
        safeText(
          getStudentField(
            student,
            'residentContact'
          ),
          'Contact not available'
        );


      const status =
        document.createElement('span');

      status.className =
        'student-row-status';


      const activeStatus =
        safeText(
          getStudentField(
            student,
            'activeStatus'
          ),
          'Unknown'
        );


      status.textContent =
        activeStatus;


      if (
        activeStatus
          .toLowerCase() ===
        'active'
      ) {

        status.style.color =
          '#15803d';

      } else {

        status.style.color =
          '#b91c1c';

      }


      const rent =
        document.createElement('span');

      rent.className =
        'student-row-detail';


      rent.textContent =
        'Monthly Rent: ' +
        formatPKR(
          getStudentField(
            student,
            'monthlyRent'
          )
        );


      button.appendChild(
        name
      );

      button.appendChild(
        cnic
      );

      button.appendChild(
        contact
      );

      button.appendChild(
        status
      );

      button.appendChild(
        rent
      );


      const rowNumber =
        getStudentRowNumber(
          student
        );


      button.addEventListener(
        'click',
        function () {

          loadStudentDetails(
            rowNumber
          );

        }
      );


      listElement.appendChild(
        button
      );

    }
  );

}


// ============================================================
// STUDENT DETAILS
// ============================================================

async function loadStudentDetails(
  rowNumber
) {

  if (
    !rowNumber ||
    Number(rowNumber) < 2
  ) {

    showError(
      'Student row number invalid hai.'
    );

    return;

  }


  hideError();


  showLoading(
    'Loading student details...'
  );


  try {

    const result =
      await apiGet(
        'student',
        {
          row: rowNumber
        }
      );


    if (
      !result ||
      !result.data
    ) {

      throw new Error(
        'Student details not found.'
      );

    }


    let studentData =
      result.data;


    if (
      studentData.student
    ) {

      studentData =
        studentData.student;

    }


    // Preserve row number
    if (
      !getStudentRowNumber(
        studentData
      )
    ) {

      studentData._rowNumber =
        Number(rowNumber);

    }


    renderStudentDetails(
      studentData
    );


  } catch (error) {

    showError(
      'Student details load nahi ho sake: ' +
      error.message
    );

  } finally {

    hideLoading();

  }

}

// ============================================================
// STUDENT DETAILS UI
// WITH ACTIVE / INACTIVE STATUS CHANGE
// ============================================================

function renderStudentDetails(
  student
) {

  appContent.innerHTML =
    '';


  const container =
    document.createElement('div');

  container.className =
    'section-card';


  const studentName =
    safeText(
      getStudentField(
        student,
        'residentName'
      ),
      'Unknown Student'
    );


  const heading =
    document.createElement('h2');

  heading.textContent =
    studentName;


  container.appendChild(
    heading
  );


  // ============================================================
  // CURRENT STATUS
  // ============================================================

  const currentStatus =
    safeText(
      getStudentField(
        student,
        'activeStatus'
      ),
      'Inactive'
    )
      .trim();


  // ============================================================
  // STATUS CHANGE SECTION
  // ============================================================

  const statusGroup =
    document.createElement('div');

  statusGroup.className =
    'detail-group';


  const statusHeading =
    document.createElement('h3');

  statusHeading.textContent =
    'Student Status';


  statusGroup.appendChild(
    statusHeading
  );


  const statusWrapper =
    document.createElement('div');

  statusWrapper.style.marginBottom =
    '12px';


  const statusLabel =
    document.createElement('label');

  statusLabel.textContent =
    'Active Status';

  statusLabel.style.display =
    'block';

  statusLabel.style.fontWeight =
    '600';

  statusLabel.style.marginBottom =
    '6px';


  const statusSelect =
    document.createElement('select');

  statusSelect.style.width =
    '100%';

  statusSelect.style.padding =
    '13px';

  statusSelect.style.border =
    '1px solid var(--border)';

  statusSelect.style.borderRadius =
    '10px';

  statusSelect.style.fontSize =
    '1rem';


  const activeOption =
    document.createElement('option');

  activeOption.value =
    'Active';

  activeOption.textContent =
    'Active';


  const inactiveOption =
    document.createElement('option');

  inactiveOption.value =
    'Inactive';

  inactiveOption.textContent =
    'Inactive';


  statusSelect.appendChild(
    activeOption
  );

  statusSelect.appendChild(
    inactiveOption
  );


  // ------------------------------------------------------------
  // Set current value
  // ------------------------------------------------------------

  if (
    currentStatus.toLowerCase() ===
    'active'
  ) {

    statusSelect.value =
      'Active';

  } else {

    statusSelect.value =
      'Inactive';

  }


  statusWrapper.appendChild(
    statusLabel
  );

  statusWrapper.appendChild(
    statusSelect
  );


  statusGroup.appendChild(
    statusWrapper
  );


  // ============================================================
  // SAVE STATUS BUTTON
  // ============================================================

  const saveStatusButton =
    document.createElement('button');

  saveStatusButton.type =
    'button';

  saveStatusButton.className =
    'menu-button';

  saveStatusButton.textContent =
    'Save Status';


  saveStatusButton.addEventListener(
    'click',
    async function () {

      const selectedStatus =
        statusSelect.value;


      // Agar same status hai
      if (
        selectedStatus.toLowerCase() ===
        currentStatus.toLowerCase()
      ) {

        const confirmed =
          window.confirm(
            'Status already ' +
            selectedStatus +
            ' hai. Phir bhi save karna hai?'
          );


        if (!confirmed) {
          return;
        }

      }


      await saveStudentStatus(
        student,
        statusSelect,
        saveStatusButton
      );

    }
  );


  statusGroup.appendChild(
    saveStatusButton
  );


  container.appendChild(
    statusGroup
  );


  // ============================================================
  // BACK BUTTON
  // ============================================================

  const backButton =
    document.createElement('button');

  backButton.type =
    'button';

  backButton.className =
    'menu-button';

  backButton.textContent =
    '← Back to Students';


  backButton.addEventListener(
    'click',
    function () {

      loadStudentList(
        currentStudentListType
      );

    }
  );


  container.appendChild(
    backButton
  );


  // ============================================================
  // EDIT FINANCIAL DETAILS
  // ============================================================

  if (
    currentStatus
      .trim()
      .toLowerCase() ===
    'active'
  ) {

    const editButton =
      document.createElement('button');

    editButton.type =
      'button';

    editButton.className =
      'menu-button';

    editButton.textContent =
      'Edit Financial Details';

    editButton.style.marginLeft =
      '8px';


    editButton.addEventListener(
      'click',
      function () {

        showEditStudentForm(
          student
        );

      }
    );


    container.appendChild(
      editButton
    );

  }


  // ============================================================
  // PERSONAL DETAILS
  // ============================================================

  addDetailGroup(
    container,
    'Personal Details',
    {

      'Resident Name':
        getStudentField(
          student,
          'residentName'
        ),

      'CNIC No':
        getStudentField(
          student,
          'cnicNo'
        ),

      'Father Name':
        getStudentField(
          student,
          'fatherName'
        ),

      'Resident Contact':
        getStudentField(
          student,
          'residentContact'
        ),

      'Email ID':
        getStudentField(
          student,
          'emailId'
        ),

      'Residence Status':
        getStudentField(
          student,
          'residenceStatus'
        ),

      'Enrollment Date':
        formatDateValue(
          getStudentField(
            student,
            'enrollmentDate'
          )
        ),

      'Guardian Contact':
        getStudentField(
          student,
          'guardianContact'
        ),

      'Email Address':
        getStudentField(
          student,
          'emailAddress'
        )

    }
  );


  // ============================================================
  // TRANSPORT
  // ============================================================

  addDetailGroup(
    container,
    'Transport',
    {

      'Personal Transport During Stay':
        getStudentField(
          student,
          'personalTransportDuringStay'
        ),

      'Transport Type':
        getStudentField(
          student,
          'transportType'
        ),

      'Registration No':
        getStudentField(
          student,
          'registrationNo'
        )

    }
  );


  // ============================================================
  // FINANCIAL DETAILS
  // ============================================================

  addDetailGroup(
    container,
    'Financial Details',
    {

      'Security Fee':
        formatPKR(
          getStudentField(
            student,
            'securityFee'
          )
        ),

      'Seat Charges':
        formatPKR(
          getStudentField(
            student,
            'seatCharges'
          )
        ),

      'Mess Charges':
        formatPKR(
          getStudentField(
            student,
            'messCharges'
          )
        ),

      'Discount':
        formatPKR(
          getStudentField(
            student,
            'discount'
          )
        ),

      'Arrears':
        formatPKR(
          getStudentField(
            student,
            'arrears'
          )
        ),

      'Misc Charges':
        formatPKR(
          getStudentField(
            student,
            'miscCharges'
          )
        ),

      'Monthly Rent':
        formatPKR(
          getStudentField(
            student,
            'monthlyRent'
          )
        )

    }
  );


  // ============================================================
  // STATUS DETAILS
  // ============================================================

  addDetailGroup(
    container,
    'Status',
    {

      'Active Status':
        getStudentField(
          student,
          'activeStatus'
        )

    }
  );


  // ============================================================
  // DOCUMENTS
  // ============================================================

  addDocumentGroup(
    container,
    student
  );


  appContent.appendChild(
    container
  );

}

// ============================================================
// SAVE STUDENT STATUS
// ============================================================

async function saveStudentStatus(
  student,
  statusSelect,
  saveButton
) {

  // ============================================================
  // GET SHEET ROW NUMBER
  // ============================================================

  const rowNumber =
    getStudentRowNumber(
      student
    );


  if (
    !rowNumber ||
    Number(rowNumber) < 2
  ) {

    showError(
      'Student row number invalid hai.'
    );

    return;
  }


  // ============================================================
  // GET NEW STATUS
  // ============================================================

  const newStatus =
    String(
      statusSelect.value || ''
    ).trim();


  if (
    newStatus !== 'Active' &&
    newStatus !== 'Inactive'
  ) {

    showError(
      'Status sirf Active ya Inactive ho sakta hai.'
    );

    return;
  }


  // ============================================================
  // SAVE BUTTON STATE
  // ============================================================

  const originalButtonText =
    saveButton.textContent;


  saveButton.disabled =
    true;

  saveButton.textContent =
    'Saving...';


  hideError();


  // ============================================================
  // SEND STATUS TO GOOGLE APPS SCRIPT
  // ============================================================

  try {

    const result =
      await apiPost(
        'setStatus',
        {

          rowNumber:
            Number(rowNumber),

          status:
            newStatus

        }
      );


    // ==========================================================
    // CHECK SERVER RESPONSE
    // ==========================================================

    if (
      !result ||
      result.success !== true
    ) {

      throw new Error(
        result &&
        result.error
          ? result.error
          : 'Student status update failed.'
      );
    }


    // ==========================================================
    // UPDATE LOCAL STUDENT OBJECT
    // ==========================================================

    if (result.data) {

      student.activeStatus =
        result.data.activeStatus;

      student.status =
        result.data.status;

      student['Active Status'] =
        result.data.activeStatus;

    } else {

      student.activeStatus =
        newStatus;

      student.status =
        newStatus;

      student['Active Status'] =
        newStatus;

    }


    // ==========================================================
    // SHOW SUCCESS
    // ==========================================================

    const successBox =
      document.createElement('div');

    successBox.className =
      'message';


    successBox.textContent =
      safeText(
        result.data &&
        result.data.studentName,
        studentNameFromStudent(
          student
        )
      ) +
      ' ka status successfully ' +
      newStatus +
      ' kar diya gaya hai.';


    statusSelect
      .parentElement
      .parentElement
      .parentElement
      .appendChild(
        successBox
      );


    // ==========================================================
    // REFRESH DASHBOARD
    // ==========================================================

    await loadDashboard();


    // ==========================================================
    // LOAD SAME STUDENT AGAIN
    // ==========================================================

    await loadStudentDetails(
      Number(rowNumber)
    );


  } catch (error) {

    console.error(
      'saveStudentStatus error:',
      error
    );


    showError(
      'Status update nahi ho saka: ' +
      error.message
    );


  } finally {

    saveButton.disabled =
      false;

    saveButton.textContent =
      originalButtonText;

  }

}


// ============================================================
// STUDENT NAME HELPER
// ============================================================

function studentNameFromStudent(
  student
) {

  return safeText(
    getStudentField(
      student,
      'residentName'
    ),
    'Student'
  );

}
// ============================================================
// DETAIL GROUP
// ============================================================

function addDetailGroup(
  parent,
  title,
  data
) {

  const group =
    document.createElement('div');

  group.className =
    'detail-group';


  const heading =
    document.createElement('h3');

  heading.textContent =
    title;


  group.appendChild(
    heading
  );


  Object.keys(data).forEach(
    function (label) {

      const row =
        document.createElement('div');

      row.className =
        'detail-row';


      const labelElement =
        document.createElement('span');

      labelElement.className =
        'detail-label';

      labelElement.textContent =
        label;


      const valueElement =
        document.createElement('span');

      valueElement.className =
        'detail-value';

      valueElement.textContent =
        safeText(
          data[label],
          '—'
        );


      row.appendChild(
        labelElement
      );

      row.appendChild(
        valueElement
      );


      group.appendChild(
        row
      );

    }
  );


  parent.appendChild(
    group
  );

}


// ============================================================
// DOCUMENTS
// ============================================================

function addDocumentGroup(
  parent,
  student
) {

  const group =
    document.createElement('div');

  group.className =
    'detail-group';


  const heading =
    document.createElement('h3');

  heading.textContent =
    'Documents';


  group.appendChild(
    heading
  );


  const documents =
    student.documents || {};


  addDocumentRow(
    group,
    'Picture',
    documents.picture
  );


  addDocumentRow(
    group,
    'CNIC Front',
    documents.cnicFront
  );


  addDocumentRow(
    group,
    'CNIC Back',
    documents.cnicBack
  );


  addDocumentRow(
    group,
    'Agreement',
    documents.agreement
  );


  parent.appendChild(
    group
  );

}


// ============================================================
// DOCUMENT ROW
// ============================================================

function addDocumentRow(
  parent,
  label,
  url
) {

  const row =
    document.createElement('div');

  row.className =
    'detail-row';


  const labelElement =
    document.createElement('span');

  labelElement.className =
    'detail-label';

  labelElement.textContent =
    label;


  const valueElement =
    document.createElement('span');

  valueElement.className =
    'detail-value';


  if (url) {

    const link =
      document.createElement('a');

    link.href =
      url;

    link.target =
      '_blank';

    link.rel =
      'noopener noreferrer';

    link.textContent =
      'View';


    valueElement.appendChild(
      link
    );

  } else {

    valueElement.textContent =
      'Not available';

  }


  row.appendChild(
    labelElement
  );

  row.appendChild(
    valueElement
  );


  parent.appendChild(
    row
  );

}


// ============================================================
// ADD STUDENT
// ============================================================

function showAddStudentForm() {

  hideError();

  appContent.innerHTML =
    '';


  const container =
    document.createElement('div');

  container.className =
    'section-card';


  const heading =
    document.createElement('h2');

  heading.textContent =
    'Add Student';


  container.appendChild(
    heading
  );


  const description =
    document.createElement('p');

  description.textContent =
    'Existing inactive student select karein aur financial details enter karein.';

  description.style.color =
    'var(--muted)';

  description.style.marginBottom =
    '16px';


  container.appendChild(
    description
  );


  const searchLabel =
    document.createElement('label');

  searchLabel.textContent =
    'Student Name';

  searchLabel.style.display =
    'block';

  searchLabel.style.fontWeight =
    '600';

  searchLabel.style.marginBottom =
    '6px';


  container.appendChild(
    searchLabel
  );


  const searchInput =
    document.createElement('input');

  searchInput.type =
    'search';

  searchInput.placeholder =
    'Type student name...';

  searchInput.id =
    'addStudentSearch';

  searchInput.style.width =
    '100%';

  searchInput.style.padding =
    '14px';

  searchInput.style.border =
    '1px solid var(--border)';

  searchInput.style.borderRadius =
    '12px';

  searchInput.style.fontSize =
    '1rem';


  container.appendChild(
    searchInput
  );


  const suggestions =
    document.createElement('div');

  suggestions.id =
    'addStudentSuggestions';

  suggestions.style.marginTop =
    '8px';


  container.appendChild(
    suggestions
  );


  const selectedBox =
    document.createElement('div');

  selectedBox.id =
    'selectedStudentBox';

  selectedBox.style.marginTop =
    '20px';


  container.appendChild(
    selectedBox
  );


  const backButton =
    document.createElement('button');

  backButton.type =
    'button';

  backButton.className =
    'menu-button';

  backButton.textContent =
    '← Back';


  backButton.style.marginTop =
    '16px';


  backButton.addEventListener(
    'click',
    function () {

      appContent.innerHTML =
        '';

    }
  );


  container.appendChild(
    backButton
  );


  appContent.appendChild(
    container
  );


  const allStudents =
    [];


  loadAllStudentsForAddForm(
    searchInput,
    suggestions,
    selectedBox,
    allStudents
  );

}


// ============================================================
// LOAD STUDENTS FOR ADD
// ============================================================

async function loadAllStudentsForAddForm(
  searchInput,
  suggestions,
  selectedBox,
  allStudents
) {

  showLoading(
    'Loading student records...'
  );


  try {

    const result =
      await apiGet(
        'allStudents'
      );


    const students =
      extractStudentArray(
        result
      );


    allStudents.push(
      ...students
    );


    searchInput.addEventListener(
      'input',
      function () {

        const query =
          searchInput.value
            .trim()
            .toLowerCase();


        renderAddSuggestions(
          allStudents,
          query,
          suggestions,
          selectedBox
        );

      }
    );


  } catch (error) {

    showError(
      'Student records load nahi ho sake: ' +
      error.message
    );

  } finally {

    hideLoading();

  }

}


// ============================================================
// ADD STUDENT SUGGESTIONS
// ============================================================

function renderAddSuggestions(
  students,
  query,
  suggestions,
  selectedBox
) {

  suggestions.innerHTML =
    '';


  if (!query) {
    return;
  }


  const matches =
    students.filter(
      function (student) {

        const name =
          String(
            getStudentField(
              student,
              'residentName'
            ) || ''
          )
            .toLowerCase();


        return name.includes(
          query
        );

      }
    );


  if (
    matches.length === 0
  ) {

    const empty =
      document.createElement('div');

    empty.className =
      'message';

    empty.textContent =
      'No matching student found.';


    suggestions.appendChild(
      empty
    );

    return;

  }


  matches.forEach(
    function (student) {

      const button =
        document.createElement('button');

      button.type =
        'button';

      button.className =
        'student-row';


      const name =
        document.createElement('span');

      name.className =
        'student-row-name';

      name.textContent =
        safeText(
          getStudentField(
            student,
            'residentName'
          ),
          'Unknown Student'
        );


      const cnic =
        document.createElement('span');

      cnic.className =
        'student-row-detail';

      cnic.textContent =
        safeText(
          getStudentField(
            student,
            'cnicNo'
          ),
          'CNIC not available'
        );


      const status =
        document.createElement('span');

      status.className =
        'student-row-status';

      status.textContent =
        safeText(
          getStudentField(
            student,
            'activeStatus'
          ),
          'Not Active'
        );


      button.appendChild(
        name
      );

      button.appendChild(
        cnic
      );

      button.appendChild(
        status
      );


      button.addEventListener(
        'click',
        function () {

          selectStudentForAdd(
            student,
            selectedBox,
            suggestions
          );

        }
      );


      suggestions.appendChild(
        button
      );

    }
  );

}


// ============================================================
// SELECT STUDENT FOR ADD
// ============================================================

function selectStudentForAdd(
  student,
  selectedBox,
  suggestions
) {

  suggestions.innerHTML =
    '';


  selectedBox.innerHTML =
    '';


  const currentStatus =
    safeText(
      getStudentField(
        student,
        'activeStatus'
      ),
      'Inactive'
    );


  const heading =
    document.createElement('h3');

  heading.textContent =
    'Selected Student';


  selectedBox.appendChild(
    heading
  );


  addDetailGroup(
    selectedBox,
    'Existing Student Details',
    {

      'Resident Name':
        getStudentField(
          student,
          'residentName'
        ),

      'CNIC No':
        getStudentField(
          student,
          'cnicNo'
        ),

      'Father Name':
        getStudentField(
          student,
          'fatherName'
        ),

      'Resident Contact':
        getStudentField(
          student,
          'residentContact'
        ),

      'Email ID':
        getStudentField(
          student,
          'emailId'
        ),

      'Residence Status':
        getStudentField(
          student,
          'residenceStatus'
        ),

      'Enrollment Date':
        formatDateValue(
          getStudentField(
            student,
            'enrollmentDate'
          )
        ),

      'Guardian Contact':
        getStudentField(
          student,
          'guardianContact'
        ),

      'Current Status':
        currentStatus

    }
  );


  if (
    currentStatus
      .trim()
      .toLowerCase() ===
    'active'
  ) {

    const warning =
      document.createElement('div');

    warning.className =
      'message';

    warning.textContent =
      'Ye student already Active hai. Add Student ki jagah Edit Student use karein.';


    selectedBox.appendChild(
      warning
    );

    return;

  }


  addAddStudentFinancialForm(
    selectedBox,
    student
  );

}


// ============================================================
// ADD STUDENT FINANCIAL FORM
// ============================================================

function addAddStudentFinancialForm(
  parent,
  student
) {

  const group =
    document.createElement('div');

  group.className =
    'detail-group';


  const heading =
    document.createElement('h3');

  heading.textContent =
    'Financial Details';


  group.appendChild(
    heading
  );


  const fields = [

    {
      key: 'Seat Charges',
      value:
        getStudentField(
          student,
          'seatCharges'
        )
    },

    {
      key: 'Mess Charges',
      value:
        getStudentField(
          student,
          'messCharges'
        )
    },

    {
      key: 'Discount',
      value:
        getStudentField(
          student,
          'discount'
        )
    },

    {
      key: 'Arrears',
      value:
        getStudentField(
          student,
          'arrears'
        )
    },

    {
      key: 'Misc Charges',
      value:
        getStudentField(
          student,
          'miscCharges'
        )
    }

  ];


  const inputs = {};


  fields.forEach(
    function (field) {

      const wrapper =
        document.createElement('div');

      wrapper.style.marginBottom =
        '12px';


      const label =
        document.createElement('label');

      label.textContent =
        field.key;

      label.style.display =
        'block';

      label.style.fontWeight =
        '600';

      label.style.marginBottom =
        '6px';


      const input =
        document.createElement('input');

      input.type =
        'number';

      input.min =
        '0';

      input.step =
        '1';

      input.value =
        toNumber(
          field.value
        );


      input.style.width =
        '100%';

      input.style.padding =
        '13px';

      input.style.border =
        '1px solid var(--border)';

      input.style.borderRadius =
        '10px';

      input.style.fontSize =
        '1rem';


      wrapper.appendChild(
        label
      );

      wrapper.appendChild(
        input
      );


      group.appendChild(
        wrapper
      );


      inputs[field.key] =
        input;

    }
  );


  const rentBox =
    document.createElement('div');

  rentBox.style.marginTop =
    '16px';

  rentBox.style.padding =
    '14px';

  rentBox.style.borderRadius =
    '12px';

  rentBox.style.background =
    'var(--background)';


  const rentLabel =
    document.createElement('div');

  rentLabel.textContent =
    'Monthly Rent';

  rentLabel.style.fontWeight =
    '600';


  const rentValue =
    document.createElement('div');

  rentValue.style.fontSize =
    '1.4rem';

  rentValue.style.fontWeight =
    '700';

  rentValue.style.marginTop =
    '4px';


  rentBox.appendChild(
    rentLabel
  );

  rentBox.appendChild(
    rentValue
  );


  group.appendChild(
    rentBox
  );


  function calculateRent() {

    const seat =
      toNumber(
        inputs['Seat Charges'].value
      );

    const mess =
      toNumber(
        inputs['Mess Charges'].value
      );

    const discount =
      toNumber(
        inputs['Discount'].value
      );

    const arrears =
      toNumber(
        inputs['Arrears'].value
      );

    const misc =
      toNumber(
        inputs['Misc Charges'].value
      );


    const monthlyRent =
      seat +
      mess +
      arrears +
      misc -
      discount;


    rentValue.textContent =
      formatPKR(
        Math.max(
          0,
          monthlyRent
        )
      );

  }


  Object.values(
    inputs
  ).forEach(
    function (input) {

      input.addEventListener(
        'input',
        calculateRent
      );

    }
  );


  calculateRent();


  const saveButton =
    document.createElement('button');

  saveButton.type =
    'button';

  saveButton.className =
    'menu-button';

  saveButton.textContent =
    'Save & Activate Student';

  saveButton.style.marginTop =
    '16px';


  saveButton.addEventListener(
    'click',
    async function () {

      await saveAddStudent(
        student,
        inputs,
        saveButton
      );

    }
  );


  group.appendChild(
    saveButton
  );


  parent.appendChild(
    group
  );

}


// ============================================================
// SAVE ADD STUDENT
// ============================================================

async function saveAddStudent(
  student,
  inputs,
  saveButton
) {

  const rowNumber =
    getStudentRowNumber(
      student
    );


  if (
    !rowNumber ||
    rowNumber < 2
  ) {

    showError(
      'Student row number invalid hai.'
    );

    return;

  }


  const financialData = {

    'Seat Charges':
      toNumber(
        inputs['Seat Charges'].value
      ),

    'Mess Charges':
      toNumber(
        inputs['Mess Charges'].value
      ),

    'Discount':
      toNumber(
        inputs['Discount'].value
      ),

    'Arrears':
      toNumber(
        inputs['Arrears'].value
      ),

    'Misc Charges':
      toNumber(
        inputs['Misc Charges'].value
      )

  };


  const monthlyRent =
    financialData['Seat Charges'] +
    financialData['Mess Charges'] +
    financialData['Arrears'] +
    financialData['Misc Charges'] -
    financialData['Discount'];


  if (
    monthlyRent < 0
  ) {

    showError(
      'Monthly Rent negative nahi ho sakta.'
    );

    return;

  }


  const confirmed =
    window.confirm(
      'Kya aap is student ko Active karna chahte hain?'
    );


  if (!confirmed) {
    return;
  }


  saveButton.disabled =
    true;

  saveButton.textContent =
    'Saving...';


  hideError();

  showLoading(
    'Saving student...'
  );


  try {

    const result =
      await apiPost(
        'addStudent',
        {
          rowNumber:
            rowNumber,

          financialData:
            financialData
        }
      );


    if (
      !result ||
      !result.data
    ) {

      throw new Error(
        'Invalid save response.'
      );

    }


    const saved =
      result.data;


    renderSaveSuccess(
      saved,
      rowNumber,
      'Student Added Successfully'
    );


    loadDashboard();


  } catch (error) {

    showError(
      'Student save nahi ho saka: ' +
      error.message
    );

  } finally {

    hideLoading();

    saveButton.disabled =
      false;

    saveButton.textContent =
      'Save & Activate Student';

  }

}


// ============================================================
// EDIT STUDENT
// ============================================================

function showEditStudentForm(
  suppliedStudent = null
) {

  hideError();

  appContent.innerHTML =
    '';


  if (suppliedStudent) {

    const suppliedRow =
      getStudentRowNumber(
        suppliedStudent
      );


    if (
      suppliedRow
    ) {

      suppliedStudent._rowNumber =
        suppliedRow;

    }


    renderEditStudentForm(
      suppliedStudent
    );

    return;

  }


  const container =
    document.createElement('div');

  container.className =
    'section-card';


  const heading =
    document.createElement('h2');

  heading.textContent =
    'Edit Student';


  container.appendChild(
    heading
  );


  const description =
    document.createElement('p');

  description.textContent =
    'Sirf Active student select karein. Edit mein financial details change ki ja sakti hain.';

  description.style.color =
    'var(--muted)';


  container.appendChild(
    description
  );


  const searchLabel =
    document.createElement('label');

  searchLabel.textContent =
    'Search Active Student';

  searchLabel.style.display =
    'block';

  searchLabel.style.fontWeight =
    '600';

  searchLabel.style.marginTop =
    '16px';

  searchLabel.style.marginBottom =
    '6px';


  container.appendChild(
    searchLabel
  );


  const searchInput =
    document.createElement('input');

  searchInput.type =
    'search';

  searchInput.placeholder =
    'Student name, CNIC or contact...';

  searchInput.style.width =
    '100%';

  searchInput.style.padding =
    '14px';

  searchInput.style.border =
    '1px solid var(--border)';

  searchInput.style.borderRadius =
    '12px';

  searchInput.style.fontSize =
    '1rem';


  container.appendChild(
    searchInput
  );


  const suggestions =
    document.createElement('div');

  suggestions.style.marginTop =
    '8px';


  container.appendChild(
    suggestions
  );


  const backButton =
    document.createElement('button');

  backButton.type =
    'button';

  backButton.className =
    'menu-button';

  backButton.textContent =
    '← Back';


  backButton.style.marginTop =
    '16px';


  backButton.addEventListener(
    'click',
    function () {

      appContent.innerHTML =
        '';

    }
  );


  container.appendChild(
    backButton
  );


  appContent.appendChild(
    container
  );


  loadAllStudentsForEdit(
  searchInput,
  suggestions
);

}

function loadAllStudentsForEdit(
  searchInput,
  suggestions
) { 
  
  

  showLoading();

  fetch(
    API_URL + '?action=allStudents'
  )
    .then(function (response) {
      return response.json();
    })
    .then(function (result) {

      hideLoading();

      if (!result.success) {
        throw new Error(
          result.error ||
          'Students load nahi ho sake.'
        );
      }

      const students =
        Array.isArray(result.data)
          ? result.data
          : [];

      function renderSuggestions() {

        suggestions.innerHTML = '';

        const query =
          String(
            searchInput.value || ''
          )
            .trim()
            .toLowerCase();


        const filtered =
          students.filter(
            function (student) {

              const name =
                String(
                  student.studentName ||
                  student.name ||
                  student.residentName ||
                  ''
                ).toLowerCase();

              const cnic =
                String(
                  student['CNIC No'] ||
                  ''
                ).toLowerCase();

              const contact =
                String(
                  student['Resident Contact'] ||
                  ''
                ).toLowerCase();

              return (
                !query ||
                name.includes(query) ||
                cnic.includes(query) ||
                contact.includes(query)
              );

            }
          );


        if (!filtered.length) {

          const empty =
            document.createElement('p');

          empty.textContent =
            'No student found.';

          empty.style.color =
            'var(--muted)';

          suggestions.appendChild(
            empty
          );

          return;

        }


        filtered.forEach(
          function (student) {

            const button =
              document.createElement('button');
              const rowNumber =
  getStudentRowNumber(student);

if (rowNumber) {
  student._rowNumber = rowNumber;
}

            button.type =
              'button';

            button.className =
              'menu-button';

            button.style.display =
              'block';

            button.style.width =
              '100%';

            button.style.textAlign =
              'left';

            button.style.marginTop =
              '8px';


            const name =
              student.studentName ||
              student.name ||
              student.residentName ||
              'Unknown Student';


            const status =
              student.activeStatus ||
              student.status ||
              '';


            button.textContent =
              name +
              (
                status
                  ? ' — ' + status
                  : ''
              );


            button.addEventListener(
              'click',
              function () {

                showEditStudentForm(
                  student
                );

              }
            );


            suggestions.appendChild(
              button
            );

          }
        );

      }


      searchInput.addEventListener(
        'input',
        renderSuggestions
      );


      renderSuggestions();

    })
    .catch(function (error) {

      hideLoading();

      showError(
        error.message ||
        'Students load karne mein problem hui.'
      );

    });

}


// ============================================================
// LOAD ACTIVE STUDENTS FOR EDIT
// ============================================================

async function loadActiveStudentsForEdit(
  searchInput,
  suggestions
) {

  showLoading(
    'Loading active students...'
  );


  try {

    const result =
      await apiGet(
        'activeStudents'
      );


    const students =
      extractStudentArray(
        result
      );


    searchInput.addEventListener(
      'input',
      function () {

        const query =
          searchInput.value
            .trim()
            .toLowerCase();


        renderEditSuggestions(
          students,
          query,
          suggestions
        );

      }
    );


  } catch (error) {

    showError(
      'Active students load nahi ho sake: ' +
      error.message
    );

  } finally {

    hideLoading();

  }

}


// ============================================================
// EDIT SUGGESTIONS
// ============================================================

function renderEditSuggestions(
  students,
  query,
  suggestions
) {

  suggestions.innerHTML =
    '';


  if (!query) {
    return;
  }


  const matches =
    students.filter(
      function (student) {

        return studentMatchesSearch(
          student,
          query
        );

      }
    );


  if (
    matches.length === 0
  ) {

    const empty =
      document.createElement('div');

    empty.className =
      'message';

    empty.textContent =
      'No active student found.';


    suggestions.appendChild(
      empty
    );

    return;

  }


  matches.forEach(
    function (student) {

      const button =
        document.createElement('button');

      button.type =
        'button';

      button.className =
        'student-row';


      const name =
        document.createElement('span');

      name.className =
        'student-row-name';

      name.textContent =
        safeText(
          getStudentField(
            student,
            'residentName'
          ),
          'Unknown Student'
        );


      const cnic =
        document.createElement('span');

      cnic.className =
        'student-row-detail';

      cnic.textContent =
        safeText(
          getStudentField(
            student,
            'cnicNo'
          ),
          'CNIC not available'
        );


      const rent =
        document.createElement('span');

      rent.className =
        'student-row-detail';

      rent.textContent =
        'Monthly Rent: ' +
        formatPKR(
          getStudentField(
            student,
            'monthlyRent'
          )
        );


      const status =
        document.createElement('span');

      status.className =
        'student-row-status';

      status.textContent =
        'Active';

      status.style.color =
        '#15803d';


      button.appendChild(
        name
      );

      button.appendChild(
        cnic
      );

      button.appendChild(
        rent
      );

      button.appendChild(
        status
      );


      button.addEventListener(
        'click',
        function () {

          // --------------------------------------------------
          // IMPORTANT:
          // Keep the selected student's row number.
          // --------------------------------------------------

          const rowNumber =
            getStudentRowNumber(
              student
            );


          if (
            !rowNumber
          ) {

            showError(
              'Is student record mein Google Sheet row number nahi mila.'
            );

            return;

          }


          loadStudentDetailsForEdit(
            rowNumber
          );

        }
      );


      suggestions.appendChild(
        button
      );

    }
  );

}


// ============================================================
// LOAD STUDENT FOR EDIT
// ============================================================

async function loadStudentDetailsForEdit(
  rowNumber
) {

  if (
    !rowNumber ||
    Number(rowNumber) < 2
  ) {

    showError(
      'Student row number invalid hai.'
    );

    return;

  }


  showLoading(
    'Loading student for editing...'
  );


  hideError();


  try {

    const result =
      await apiGet(
        'student',
        {
          row:
            Number(rowNumber)
        }
      );


    if (
      !result ||
      !result.data
    ) {

      throw new Error(
        'Student details not found.'
      );

    }


    let student =
      result.data;


    if (
      student.student
    ) {

      student =
        student.student;

    }


    // --------------------------------------------------------
    // CRITICAL FIX:
    // Always preserve row number returned by selection.
    // --------------------------------------------------------

    student._rowNumber =
      Number(rowNumber);


    const status =
      safeText(
        getStudentField(
          student,
          'activeStatus'
        ),
        ''
      )
        .trim()
        .toLowerCase();


    if (
      status !== 'active'
    ) {

      throw new Error(
        'Only Active students can be edited.'
      );

    }


    renderEditStudentForm(
      student
    );


  } catch (error) {

    showError(
      'Student edit form load nahi ho saka: ' +
      error.message
    );

  } finally {

    hideLoading();

  }

}


// ============================================================
// RENDER EDIT FORM
// ============================================================

function renderEditStudentForm(
  student
) {

  appContent.innerHTML = '';

  const container =
    document.createElement('div');

  container.className =
    'section-card';


  const heading =
    document.createElement('h2');

  heading.textContent =
    'Edit Student';

  container.appendChild(
    heading
  );


  // ----------------------------------------------------------
  // Student Name / Status
  // ----------------------------------------------------------

  const studentName =
    safeText(
      getStudentField(
        student,
        'residentName'
      ),
      'Unknown Student'
    );


  const info =
    document.createElement('div');

  info.className =
    'message';

  info.textContent =
    studentName +
    ' — ' +
    safeText(
      getStudentField(
        student,
        'activeStatus'
      ),
      ''
    );

  container.appendChild(
    info
  );


  // ----------------------------------------------------------
  // ALL STUDENT DATA
  // ----------------------------------------------------------

  const group =
    document.createElement('div');

  group.className =
    'detail-group';


  const groupHeading =
    document.createElement('h3');

  groupHeading.textContent =
    'Student Details';

  group.appendChild(
    groupHeading
  );


  /*
   * These are frontend/helper fields.
   * They are NOT Google Sheet headers and therefore
   * must not be sent to the backend.
   */
  const excludedFields = [
    '_rowNumber',
    'rowNumber',
    'name',
    'studentName',
    'residentName',
    'displayName',
    'activeStatus',
    'status'
  ];


  const inputs = {};


  /*
   * student object returned from Google Apps Script
   * contains the actual Google Sheet header names.
   *
   * We create an editable input for every real field.
   */
  Object.keys(student).forEach(
    function (field) {

      if (
        excludedFields.indexOf(field) !== -1
      ) {
        return;
      }


      /*
       * Ignore empty/helper object values.
       */
      if (
        field === 'student' ||
        field === 'financialData' ||
        field === 'personal' ||
        field === 'transport' ||
        field === 'documents'
      ) {
        return;
      }


      const wrapper =
        document.createElement('div');

      wrapper.style.marginBottom =
        '14px';


      const label =
        document.createElement('label');

      label.textContent =
        field;

      label.style.display =
        'block';

      label.style.fontWeight =
        '600';

      label.style.marginBottom =
        '6px';


      const input =
        document.createElement('input');

      input.type =
        'text';

      input.value =
        student[field] == null
          ? ''
          : String(student[field]);


      input.style.width =
        '100%';

      input.style.padding =
        '13px';

      input.style.border =
        '1px solid var(--border)';

      input.style.borderRadius =
        '10px';

      input.style.fontSize =
        '1rem';


      wrapper.appendChild(
        label
      );

      wrapper.appendChild(
        input
      );


      group.appendChild(
        wrapper
      );


      inputs[field] =
        input;

    }
  );


  // ----------------------------------------------------------
  // SAVE
  // ----------------------------------------------------------

  const saveButton =
    document.createElement('button');

  saveButton.type =
    'button';

  saveButton.className =
    'menu-button';

  saveButton.textContent =
    'Save Changes';

  saveButton.style.marginTop =
    '16px';


  saveButton.addEventListener(
    'click',
    async function () {

      await saveEditedStudent(
        student,
        inputs,
        saveButton
      );

    }
  );


  group.appendChild(
    saveButton
  );


  // ----------------------------------------------------------
  // CANCEL
  // ----------------------------------------------------------

  const cancelButton =
    document.createElement('button');

  cancelButton.type =
    'button';

  cancelButton.className =
    'menu-button';

  cancelButton.textContent =
    'Cancel';


  cancelButton.style.marginTop =
    '10px';

  cancelButton.style.marginLeft =
    '8px';


  cancelButton.addEventListener(
    'click',
    function () {

      renderStudentDetails(
        student
      );

    }
  );


  group.appendChild(
    cancelButton
  );


  container.appendChild(
    group
  );


  // ----------------------------------------------------------
  // BACK
  // ----------------------------------------------------------

  const backButton =
    document.createElement('button');

  backButton.type =
    'button';

  backButton.className =
    'menu-button';

  backButton.textContent =
    '← Back to Student Details';


  backButton.style.marginTop =
    '16px';


  backButton.addEventListener(
    'click',
    function () {

      renderStudentDetails(
        student
      );

    }
  );


  container.appendChild(
    backButton
  );


  appContent.appendChild(
    container
  );

}


/* ==========================================================
 * Helper for Edit Student field names
 * ========================================================== */

function normalizeEditFieldKey(value) {

  return String(
    value || ''
  )
    .trim()
    .toLowerCase()
    .replace(
      /[^a-z0-9]/g,
      ''
    );

}


// ============================================================
// SAVE EDITED STUDENT
// ============================================================

async function saveEditedStudent(
  student,
  inputs,
  saveButton
) {

  // ----------------------------------------------------------
  // ROW NUMBER
  // ----------------------------------------------------------

  const rowNumber =
    getStudentRowNumber(
      student
    );


  if (
    !rowNumber ||
    Number(rowNumber) < 2
  ) {

    showError(
      'Student row number invalid hai.'
    );

    return;

  }


  // ----------------------------------------------------------
  // COLLECT ALL EDITABLE FIELDS
  // ----------------------------------------------------------

  const studentData = {};


  Object.keys(inputs).forEach(
    function (field) {

      studentData[field] =
        inputs[field].value;

    }
  );


  // ----------------------------------------------------------
  // MONTHLY RENT VALIDATION
  // ----------------------------------------------------------

  const seat =
    toNumber(
      studentData['Seat Charges']
    );

  const mess =
    toNumber(
      studentData['Mess Charges']
    );

  const discount =
    toNumber(
      studentData['Discount']
    );

  const arrears =
    toNumber(
      studentData['Arrears']
    );

  const misc =
    toNumber(
      studentData['Misc Charges']
    );


  const monthlyRent =
    seat +
    mess +
    arrears +
    misc -
    discount;


  if (
    monthlyRent < 0
  ) {

    showError(
      'Monthly Rent negative nahi ho sakta.'
    );

    return;

  }


  // ----------------------------------------------------------
  // CONFIRMATION
  // ----------------------------------------------------------

  const studentName =
    safeText(
      getStudentField(
        student,
        'residentName'
      ),
      'student'
    );


  const confirmed =
    window.confirm(
      'Kya aap ' +
      studentName +
      ' ki complete student details update karna chahte hain?'
    );


  if (!confirmed) {
    return;
  }


  // ----------------------------------------------------------
  // SAVE STATE
  // ----------------------------------------------------------

  saveButton.disabled =
    true;

  saveButton.textContent =
    'Saving...';


  hideError();

  showLoading(
    'Saving student details...'
  );


  // ----------------------------------------------------------
  // API
  // ----------------------------------------------------------

  try {

    const result =
      await apiPost(
        'editStudent',
        {

          rowNumber:
            Number(rowNumber),

          studentData:
            studentData

        }
      );


    if (
      !result ||
      !result.data
    ) {

      throw new Error(
        'Invalid edit response.'
      );

    }


    const saved =
  result.data;


// --------------------------------------------------------
// UPDATE LOCAL STUDENT DATA
// --------------------------------------------------------

if (
  saved.student &&
  typeof saved.student === 'object'
) {

  Object.keys(saved.student).forEach(
    function (field) {

      student[field] =
        saved.student[field];

    }
  );

}


// Preserve row number
student._rowNumber =
  Number(rowNumber);

student.rowNumber =
  Number(rowNumber);


// Preserve common helper fields
student.studentName =
  saved.studentName ||
  student.studentName ||
  student.residentName ||
  '';

student.residentName =
  saved.residentName ||
  student.residentName ||
  student.studentName ||
  '';

student.name =
  student.studentName;

student.displayName =
  student.studentName;

student.activeStatus =
  saved.activeStatus ||
  student.activeStatus ||
  '';

student.status =
  student.activeStatus;


// --------------------------------------------------------
// SUCCESS
// --------------------------------------------------------

renderSaveSuccess(
  saved,
  rowNumber,
  'Student Updated Successfully'
);


// Refresh dashboard
loadDashboard();


  } catch (error) {

    showError(
      'Student update nahi ho saka: ' +
      error.message
    );


  } finally {

    hideLoading();

    saveButton.disabled =
      false;

    saveButton.textContent =
      'Save Changes';

  }

}


// ============================================================
// SAVE SUCCESS UI
// ============================================================

function renderSaveSuccess(
  saved,
  rowNumber,
  title
) {

  appContent.innerHTML =
    '';


  const successBox =
    document.createElement('div');

  successBox.className =
    'section-card';


  const heading =
    document.createElement('h2');

  heading.textContent =
    title;


  successBox.appendChild(
    heading
  );


  const message =
    document.createElement('div');

  message.className =
    'message';


  message.textContent =
    safeText(
      saved.studentName,
      'Student'
    ) +
    ' successfully updated.\n' +
    'Monthly Rent: ' +
    formatPKR(
      saved.monthlyRent
    );


  message.style.whiteSpace =
    'pre-line';


  successBox.appendChild(
    message
  );


  const viewButton =
    document.createElement('button');

  viewButton.type =
    'button';

  viewButton.className =
    'menu-button';

  viewButton.textContent =
    'View Student';


  viewButton.style.marginTop =
    '12px';


  viewButton.addEventListener(
    'click',
    function () {

      loadStudentDetails(
        rowNumber
      );

    }
  );


  successBox.appendChild(
    viewButton
  );


  const dashboardButton =
    document.createElement('button');

  dashboardButton.type =
    'button';

  dashboardButton.className =
    'menu-button';

  dashboardButton.textContent =
    'Back to Dashboard';


  dashboardButton.style.marginTop =
    '10px';

  dashboardButton.style.marginLeft =
    '8px';


  dashboardButton.addEventListener(
    'click',
    function () {

      loadDashboard();

    }
  );


  successBox.appendChild(
    dashboardButton
  );


  appContent.appendChild(
    successBox
  );

}


// ============================================================
// UI HELPERS
// ============================================================

function showLoading(
  message
) {

  if (!loadingMessage) {
    return;
  }


  loadingMessage.textContent =
    message ||
    'Loading...';


  loadingMessage.classList.remove(
    'hidden'
  );

}


function hideLoading() {

  if (!loadingMessage) {
    return;
  }


  loadingMessage.classList.add(
    'hidden'
  );

}


function showError(
  message
) {

  if (!errorMessage) {
    return;
  }


  errorMessage.textContent =
    message;


  errorMessage.classList.remove(
    'hidden'
  );

}


function hideError() {

  if (!errorMessage) {
    return;
  }


  errorMessage.classList.add(
    'hidden'
  );

}


function renderEmptyContent(
  message
) {

  appContent.innerHTML =
    '';


  const box =
    document.createElement('div');

  box.className =
    'section-card';


  const text =
    document.createElement('div');

  text.className =
    'message';

  text.textContent =
    message;


  box.appendChild(
    text
  );


  appContent.appendChild(
    box
  );

}


// ============================================================
// DATA HELPERS
// ============================================================

function safeText(
  value,
  fallback = ''
) {

  if (
    value === null ||
    value === undefined ||
    String(value).trim() === ''
  ) {

    return fallback;

  }


  return String(value);

}


// ============================================================
// NUMBER VALUE
// ============================================================

function numberValue(
  value
) {

  const number =
    Number(value);


  if (
    Number.isNaN(number)
  ) {

    return 0;

  }


  return number;

}


// ============================================================
// TO NUMBER
// ============================================================

function toNumber(
  value
) {

  if (
    value === null ||
    value === undefined ||
    value === ''
  ) {

    return 0;

  }


  if (
    typeof value === 'number'
  ) {

    return value;

  }


  const cleaned =
    String(value)
      .replace(
        /[^0-9.-]/g,
        ''
      );


  const number =
    Number(cleaned);


  return Number.isNaN(number)
    ? 0
    : number;

}


// ============================================================
// FORMAT PKR
// ============================================================

function formatPKR(
  value
) {

  const number =
    toNumber(value);


  return (
    'PKR ' +
    number.toLocaleString(
      'en-PK'
    )
  );

}


// ============================================================
// FORMAT DATE
// ============================================================

function formatDateValue(
  value
) {

  if (!value) {
    return '—';
  }


  const date =
    new Date(value);


  if (
    Number.isNaN(
      date.getTime()
    )
  ) {

    return String(value);

  }


  return date.toLocaleDateString(
    'en-GB'
  );

}


// ============================================================
// GET NESTED VALUE
// ============================================================

function getNested(
  object,
  path
) {

  return path
    .split('.')
    .reduce(
      function (
        current,
        key
      ) {

        if (
          current === null ||
          current === undefined
        ) {

          return undefined;

        }


        return current[key];

      },
      object
    );

}