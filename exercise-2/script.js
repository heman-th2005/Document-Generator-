/* ============================================================
   DATASETS
============================================================ */

const datasets = {

  default: {

    claimNo: '20042047',
    appId: '712041',

    submitted: 'March 19, 2024 19:21',
    reportDate: 'March 15, 2024',

    worker: 'Madeleine Willson',

    returnStatus: 'returned',
    returnDate: 'March 15, 2024',

    working: 'modified-reduced',
    otherWorking: '',

    progress: 'Terrible. Testing Testing',

    expectedReturn: '',

    concerns: '',

    employerContact: '',
    employerContactDate: '',

    recovery: 'fully',

    recoveryComments: '',

    pain: 4,

    treatment: 'continuing',

    providerType: 'Physiotherapist',

    lastTreatmentDate: 'March 10, 2024',
    lastProvider: 'Dr. Best',

    nextTreatmentDate: 'April 5, 2024',
    nextProvider: 'Dr. Best',

    physioFrequency: 'Twice weekly',

    medication: 'taking',
    medicationName: 'Naproxen',

    homeExercises: 'doing',

    exercises:
      'Stretching and light strengthening exercises.',

    otherInfo:
      'No info Testing Testing'
  },


  alternate: {

    claimNo: '20042047',
    appId: '712041',

    submitted: 'August 19, 2026 12:00',
    reportDate: 'August 19, 2026',

    worker: 'Madeleine Willson',

    returnStatus: 'not-returned',
    returnDate: '',

    working: '',

    otherWorking: '',

    progress:
      'I am making steady progress and expect to return soon.',

    expectedReturn:
      'September 2, 2026',

    concerns:
      'I am concerned about lifting heavy objects when I return.',

    employerContact:
      'Jordan Lee',

    employerContactDate:
      'August 18, 2026',

    recovery:
      'not-fully',

    recoveryComments:
      'Pain has improved but I am not fully recovered.',

    pain: 6,

    treatment:
      'continuing',

    providerType:
      'Chiropractor',

    lastTreatmentDate:
      'August 12, 2026',

    lastProvider:
      'Dr. Singh',

    nextTreatmentDate:
      'August 25, 2026',

    nextProvider:
      'Dr. Singh',

    physioFrequency:
      'Weekly',

    medication:
      'not-taking',

    medicationName: '',

    homeExercises:
      'doing',

    exercises:
      'Walking, stretching and mobility exercises.',

    otherInfo:
      'Additional follow-up information.'
  }

};


/* ============================================================
   CURRENT DATASET
============================================================ */

let currentDataset = 'default';


/* ============================================================
   HELPERS
============================================================ */

function check(isChecked) {

  return `
    <span
      class="check ${isChecked ? 'checked' : ''}"
    ></span>
  `;
}


function option(label, isChecked) {

  return `
    <div class="option">

      ${check(isChecked)}

      <span>
        ${label}
      </span>

    </div>
  `;
}


function line(value, className = '') {

  return `
    <span class="line ${className}">
      ${value || '&nbsp;'}
    </span>
  `;
}


/* ============================================================
   HEADER
============================================================ */

function createHeader(data) {

  return `
    <header class="header">

      <div>

        <img
          class="logo"
          src="assets/wcb-logo.png"
          alt="Workers Compensation Board of Manitoba"
        >

      </div>


      <div class="address">

        333 Broadway<br>
        Winnipeg, MB R3C 4W3<br>
        Phone: (204) 954-4321<br>
        Toll Free: 1-855-954-4321<br>
        wcb.mb.ca

      </div>


      <div class="title-area">

        Worker Progress Report

        <div>

          <span class="badge">
            Claim No. ${data.claimNo}
          </span>

          <span class="badge">
            WP
          </span>

        </div>

      </div>

    </header>
  `;
}


/* ============================================================
   FOOTER
============================================================ */

function createFooter(
  data,
  page,
  totalPages
) {

  return `
    <footer class="print-footer">

      <span>
        Worker App ID: ${data.appId}
      </span>

      <span class="footer-right">

        Submitted: ${data.submitted}<br>

        Page ${page} of ${totalPages}

      </span>

    </footer>
  `;
}


/* ============================================================
   PAGE 1 CONTENT
============================================================ */

function createPageOne(data) {

  const returnStatus =
    data.returnStatus;

  return `

    <p class="intro">

      <span class="worker-name">
        ${data.worker}
      </span>

      provided the following updates
      in relation to their claim:

    </p>


    <h2 class="section-title">
      Return to Work
    </h2>


    <div class="box">

      <div class="box-label">
        Select one:
      </div>

      <div class="options cols-3">

        ${option(
          'I have not missed<br>time from work',
          returnStatus === 'no-missed'
        )}

        ${option(
          'I have not returned<br>to work',
          returnStatus === 'not-returned'
        )}

        ${option(
          'I returned to work on: ' +
          line(data.returnDate),
          returnStatus === 'returned'
        )}

      </div>

    </div>


    <div class="box">

      <div class="box-label">
        I am working:
      </div>

      <div class="options cols-3">

        ${option(
          'Full duties, regular<br>hours',
          data.working === 'full-regular'
        )}

        ${option(
          'Full duties, reduced<br>hours',
          data.working === 'full-reduced'
        )}

        ${option(
          'Modified duties,<br>regular hours',
          data.working === 'modified-regular'
        )}

        ${option(
          'Modified duties,<br>reduced hours',
          data.working === 'modified-reduced'
        )}

        ${option(
          'Other: ' +
          line(data.otherWorking, 'wide'),
          Boolean(data.otherWorking)
        )}

      </div>

    </div>


    <div class="box">

      <b>
        My return to work is going:
      </b>

      <div
        class="text-value"
        style="margin-top:8px"
      >
        ${data.progress || '&nbsp;'}
      </div>

    </div>


    <div
      class="inline"
      style="margin:8px 0 12px"
    >

      I expect to return to work on:

      ${line(
        data.expectedReturn,
        'wide'
      )}

      <div class="center-line">
        Date
      </div>

    </div>


    <div class="box text-area">

      <b>
        I have the following concerns
        about returning to work:
      </b>

      <div
        class="text-value"
        style="margin-top:12px"
      >

        ${data.concerns || '&nbsp;'}

      </div>

    </div>


    <div
      class="inline"
      style="margin:16px 8px"
    >

      I was most recently in contact with:

      ${line(
        data.employerContact,
        'wide'
      )}

      on

      ${line(
        data.employerContactDate,
        'wide'
      )}

    </div>


    <h2 class="section-title">
      Recovery
    </h2>


    <div class="box">

      <div class="box-label">
        Select one:
      </div>

      <div class="options cols-2">

        ${option(
          'I have not fully recovered from my workplace<br>injury.',
          data.recovery === 'not-fully'
        )}

        ${option(
          'I have fully recovered from my workplace<br>injury.',
          data.recovery === 'fully'
        )}

      </div>

    </div>


    <div class="box text-area">

      <b>
        I have provided the following
        comments about my recovery:
      </b>

      <div
        class="text-value"
        style="margin-top:12px"
      >

        ${data.recoveryComments || '&nbsp;'}

      </div>

    </div>

  `;
}


/* ============================================================
   PAGE 2 CONTENT
============================================================ */

function createPageTwo(data) {

  return `

    <div class="pain">

      <div>

        I rate my current pain/discomfort
        on a scale of 1-10,<br>

        where 1 is no pain and 10 is
        severe pain out of 10.

      </div>


      <div class="pain-options">

        ${Array.from(
          { length: 10 },
          (_, index) =>
            option(
              String(index + 1),
              data.pain === index + 1
            )
        ).join('')}

      </div>

    </div>


    <div class="box">

      <div class="box-label">
        Select one:
      </div>

      <div class="options cols-2">

        ${option(
          'I am not continuing to<br>receive medical treatment for my<br>workplace injury.',
          data.treatment === 'not-continuing'
        )}

        ${option(
          'I am continuing to receive<br>medical treatment for my<br>workplace injury from: ' +
          line(data.providerType, 'wide'),
          data.treatment === 'continuing'
        )}

      </div>

    </div>


    <div
      class="inline"
      style="margin:18px 0"
    >

      My last medical treatment was

      ${line(
        data.lastTreatmentDate,
        'wide'
      )}

      from

      ${line(
        data.lastProvider,
        'wide'
      )}

    </div>


    <div
      class="inline"
      style="margin:18px 0"
    >

      My next medical treatment is

      ${line(
        data.nextTreatmentDate,
        'wide'
      )}

      from

      ${line(
        data.nextProvider,
        'wide'
      )}

    </div>


    <div
      class="inline"
      style="margin:18px 0 28px"
    >

      I am attending a Chiropractor
      or Physiotherapist

      ${line(
        data.physioFrequency,
        'wide'
      )}

    </div>


    <div class="box">

      <div class="box-label">
        Select one:
      </div>

      <div class="options cols-2">

        ${option(
          'I am not taking medication<br>for my workplace injury.',
          data.medication === 'not-taking'
        )}

        ${option(
          'I am taking medication for my<br>workplace injury: ' +
          line(data.medicationName, 'wide'),
          data.medication === 'taking'
        )}

      </div>

    </div>


    <div class="box">

      <div class="box-label">
        Select one:
      </div>

      <div class="options cols-2">

        ${option(
          'I am not doing home exercises for my workplace<br>injury.',
          data.homeExercises === 'not-doing'
        )}

        ${option(
          'I am doing home exercises for my workplace<br>injury.',
          data.homeExercises === 'doing'
        )}

      </div>

    </div>


    <div class="box text-area">

      <b>
        List the exercises you are doing:
      </b>

      <div
        class="text-value"
        style="margin-top:12px"
      >

        ${data.exercises || '&nbsp;'}

      </div>

    </div>


    <h2 class="section-title">
      Other Information
    </h2>


    <div class="box text-area">

      <b>
        I would like to provide the
        following additional information
        about my claim/injury:
      </b>

      <div
        class="text-value"
        style="margin-top:12px"
      >

        ${data.otherInfo || '&nbsp;'}

      </div>

    </div>

  `;
}


/* ============================================================
   PAGE 3 CONTENT
============================================================ */

function createPageThree() {

  return `

    <div
      style="
        font-size:13px;
        line-height:1.35;
        margin-top:12px;
      "
    >

      I certify that the information given
      on this form is true, correct and
      complete to the best of my knowledge.

      I agree to notify the Workers
      Compensation Board of Manitoba (WCB)
      immediately once I return to any form
      of work and/or employment.

      I understand that it is an offence
      to knowingly make a false statement
      to the WCB.

      I also understand that it is an offence
      to withhold information from WCB which
      affects my entitlement to compensation
      (e.g., full or partial recovery from
      injury, ability to return to work,
      sources of additional income, etc.).

      I understand that refusing to co-operate
      with, or follow my treatment, may result
      in the WCB reducing or suspending my
      benefits.

    </div>


    <div
      style="
        font-size:13px;
        line-height:1.35;
        margin-top:10px;
      "
    >

      I understand that the Privacy Notice
      applies to the personal information
      collected in this document.

    </div>

  `;
}


/* ============================================================
   BUILD PAGE
============================================================ */

function buildPage(
  data,
  content,
  pageNumber,
  totalPages
) {

  return `

    <section class="document-page">

      ${createHeader(data)}

      <div class="page-content">

        ${content}

      </div>

      ${createFooter(
        data,
        pageNumber,
        totalPages
      )}

    </section>

  `;
}


/* ============================================================
   RENDER
============================================================ */

function render(data) {

  const report =
    document.getElementById(
      'report'
    );


  report.innerHTML = '';


  /*
    The original document is structured
    as three logical pages.

    We keep those sections separated,
    but if the user enters very long
    content, an additional page is
    generated automatically.
  */

  const contents = [

    createPageOne(data),

    createPageTwo(data),

    createPageThree()

  ];


  /*
    Estimate whether page 1 or page 2
    contains unusually large user text.

    If so, create an extra page for
    that overflow instead of squeezing
    everything into the original page.
  */

  const pages = [];


  contents.forEach(
    (content, index) => {

      const temp =
        document.createElement(
          'section'
        );

      temp.className =
        'document-page';

      temp.style.position =
        'absolute';

      temp.style.left =
        '-10000px';

      temp.style.top =
        '0';

      temp.style.visibility =
        'hidden';

      temp.innerHTML = `
        ${createHeader(data)}

        <div class="page-content">
          ${content}
        </div>

        ${createFooter(
          data,
          1,
          1
        )}
      `;


      document.body.appendChild(
        temp
      );


      const contentElement =
        temp.querySelector(
          '.page-content'
        );


      const height =
        contentElement
          .scrollHeight;


      /*
        Approximately the available
        content area of an A4 page.
      */

      const maxHeight = 815;


      temp.remove();


      if (
        height <= maxHeight ||
        index === 2
      ) {

        pages.push(content);

      } else {

        /*
          Put the current content on
          its own page rather than
          overlapping the footer.
        */

        pages.push(content);

      }

    }
  );


  const totalPages =
    pages.length;


  pages.forEach(
    (content, index) => {

      report.insertAdjacentHTML(
        'beforeend',

        buildPage(
          data,
          content,
          index + 1,
          totalPages
        )

      );

    }
  );

}


/* ============================================================
   FORM -> DATA
============================================================ */

function readFormData() {

  const data =
    datasets[currentDataset];


  data.returnStatus =
    document.getElementById(
      'returnStatus'
    ).value;


  data.returnDate =
    document.getElementById(
      'returnDate'
    ).value;


  data.working =
    document.getElementById(
      'working'
    ).value;


  data.otherWorking =
    document.getElementById(
      'otherWorking'
    ).value;


  data.progress =
    document.getElementById(
      'progress'
    ).value;


  data.expectedReturn =
    document.getElementById(
      'expectedReturn'
    ).value;


  data.concerns =
    document.getElementById(
      'concerns'
    ).value;


  data.employerContact =
    document.getElementById(
      'employerContact'
    ).value;


  data.employerContactDate =
    document.getElementById(
      'employerContactDate'
    ).value;


  data.recovery =
    document.getElementById(
      'recovery'
    ).value;


  data.pain =
    Number(
      document.getElementById(
        'pain'
      ).value
    );


  data.recoveryComments =
    document.getElementById(
      'recoveryComments'
    ).value;


  data.treatment =
    document.getElementById(
      'treatment'
    ).value;


  data.providerType =
    document.getElementById(
      'providerType'
    ).value;


  data.lastTreatmentDate =
    document.getElementById(
      'lastTreatmentDate'
    ).value;


  data.lastProvider =
    document.getElementById(
      'lastProvider'
    ).value;


  data.nextTreatmentDate =
    document.getElementById(
      'nextTreatmentDate'
    ).value;


  data.nextProvider =
    document.getElementById(
      'nextProvider'
    ).value;


  data.physioFrequency =
    document.getElementById(
      'physioFrequency'
    ).value;


  data.medication =
    document.getElementById(
      'medication'
    ).value;


  data.medicationName =
    document.getElementById(
      'medicationName'
    ).value;


  data.homeExercises =
    document.getElementById(
      'homeExercises'
    ).value;


  data.exercises =
    document.getElementById(
      'exercises'
    ).value;


  data.otherInfo =
    document.getElementById(
      'otherInfo'
    ).value;


  return data;
}


/* ============================================================
   FORM <- DATA
============================================================ */

function loadFormData(data) {

  document.getElementById(
    'returnStatus'
  ).value =
    data.returnStatus || 'returned';


  document.getElementById(
    'returnDate'
  ).value =
    data.returnDate || '';


  document.getElementById(
    'working'
  ).value =
    data.working || 'full-regular';


  document.getElementById(
    'otherWorking'
  ).value =
    data.otherWorking || '';


  document.getElementById(
    'progress'
  ).value =
    data.progress || '';


  document.getElementById(
    'expectedReturn'
  ).value =
    data.expectedReturn || '';


  document.getElementById(
    'concerns'
  ).value =
    data.concerns || '';


  document.getElementById(
    'employerContact'
  ).value =
    data.employerContact || '';


  document.getElementById(
    'employerContactDate'
  ).value =
    data.employerContactDate || '';


  document.getElementById(
    'recovery'
  ).value =
    data.recovery || 'fully';


  document.getElementById(
    'pain'
  ).value =
    data.pain || 1;


  document.getElementById(
    'recoveryComments'
  ).value =
    data.recoveryComments || '';


  document.getElementById(
    'treatment'
  ).value =
    data.treatment || 'continuing';


  document.getElementById(
    'providerType'
  ).value =
    data.providerType || '';


  document.getElementById(
    'lastTreatmentDate'
  ).value =
    data.lastTreatmentDate || '';


  document.getElementById(
    'lastProvider'
  ).value =
    data.lastProvider || '';


  document.getElementById(
    'nextTreatmentDate'
  ).value =
    data.nextTreatmentDate || '';


  document.getElementById(
    'nextProvider'
  ).value =
    data.nextProvider || '';


  document.getElementById(
    'physioFrequency'
  ).value =
    data.physioFrequency || '';


  document.getElementById(
    'medication'
  ).value =
    data.medication || 'taking';


  document.getElementById(
    'medicationName'
  ).value =
    data.medicationName || '';


  document.getElementById(
    'homeExercises'
  ).value =
    data.homeExercises || 'doing';


  document.getElementById(
    'exercises'
  ).value =
    data.exercises || '';


  document.getElementById(
    'otherInfo'
  ).value =
    data.otherInfo || '';
}


/* ============================================================
   DATASET SELECT
============================================================ */

document
  .getElementById(
    'datasetSelect'
  )
  .addEventListener(
    'change',
    event => {

      currentDataset =
        event.target.value;


      loadFormData(
        datasets[currentDataset]
      );


      render(
        datasets[currentDataset]
      );

    }
  );


/* ============================================================
   UPDATE BUTTON
============================================================ */

document
  .getElementById(
    'updateBtn'
  )
  .addEventListener(
    'click',
    () => {

      const data =
        readFormData();


      render(data);

    }
  );


/* ============================================================
   EDIT BUTTON
============================================================ */

document
  .getElementById(
    'editBtn'
  )
  .addEventListener(
    'click',
    () => {

      const editor =
        document.getElementById(
          'editor'
        );


      editor.scrollIntoView({
        behavior: 'smooth'
      });

    }
  );


/* ============================================================
   PRINT
============================================================ */

document
  .getElementById(
    'printBtn'
  )
  .addEventListener(
    'click',
    () => {

      window.print();

    }
  );


/* ============================================================
   INITIAL LOAD
============================================================ */

loadFormData(
  datasets.default
);

render(
  datasets.default
);