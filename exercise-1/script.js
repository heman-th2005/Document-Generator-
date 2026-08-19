/* ============================================================
   DATASETS
============================================================ */

const datasets = {

  default: {

    claimNo: '20042047',
    appId: '712041',
    submitted: 'March 28, 2024 20:43',
    worker: 'Madeleine Willson',

    prescription: [
      [
        'Naproxen',
        'February 28, 2024',
        'February 29, 2024',
        'Dr. Best',
        '$20.00'
      ]
    ],

    otc: [
      [
        'Advil',
        'March 28, 2024',
        '$8.00',
        'Shoppers Drug Mart',
        'Pain'
      ]
    ],

    supplies: [
      [
        'Tensor',
        'February 28, 2024',
        'Yes',
        'Dr. Best',
        '$10.00',
        'Shoppers DrugMart'
      ]
    ],

    parking: [
      [
        '333 St Mary Ave, Winnipeg MB R3C4A5, Canada',
        'March 28, 2024',
        '$10.00',
        'yes',
        '12245'
      ]
    ],

    mileage: [
      [
        'March 28, 2024',
        'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada',
        'WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada',
        '20 km'
      ]
    ],

    taxi: [
      [
        'March 28, 2024',
        '',
        'HSC Winnipeg Women’s Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada',
        'Bus',
        '$3.00'
      ],

      [
        'March 27, 2024',
        '25 Furby St, Winnipeg MB R3C2A2, Canada',
        '440 Edmonton St, Winnipeg MB R3B 2M4, Canada',
        'Taxi',
        '$15.00'
      ]
    ]
  },


  expanded: {

    claimNo: '20042047',
    appId: '712041',
    submitted: 'August 19, 2026 12:00',
    worker: 'Madeleine Willson',

    prescription: [
      [
        'Naproxen',
        'August 1, 2026',
        'August 2, 2026',
        'Dr. Best',
        '$20.00'
      ],

      [
        'Ibuprofen',
        'August 5, 2026',
        'August 5, 2026',
        'Dr. Singh',
        '$14.50'
      ],

      [
        'Cyclobenzaprine',
        'August 10, 2026',
        'August 10, 2026',
        'Dr. Singh',
        '$31.25'
      ]
    ],

    otc: [
      [
        'Advil',
        'August 3, 2026',
        '$8.00',
        'Shoppers Drug Mart',
        'Pain'
      ],

      [
        'Ice Pack',
        'August 7, 2026',
        '$12.00',
        'London Drugs',
        'Swelling'
      ],

      [
        'Bandage Roll',
        'August 9, 2026',
        '$6.50',
        'Walmart',
        'Support'
      ]
    ],

    supplies: [
      [
        'Tensor',
        'August 1, 2026',
        'Yes',
        'Dr. Best',
        '$10.00',
        'Shoppers DrugMart'
      ],

      [
        'Wrist Brace',
        'August 4, 2026',
        'Yes',
        'Dr. Singh',
        '$25.00',
        'MediStore'
      ]
    ],

    parking: [
      [
        '333 St Mary Ave, Winnipeg MB R3C4A5, Canada',
        'August 8, 2026',
        '$10.00',
        'yes',
        '12245'
      ],

      [
        '820 Sherbrook St, Winnipeg MB R3A 1R9, Canada',
        'August 11, 2026',
        '$12.00',
        'yes',
        '12781'
      ]
    ],

    mileage: [
      [
        'August 8, 2026',
        'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada',
        'WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada',
        '20 km'
      ],

      [
        'August 11, 2026',
        'Health Sciences Centre, Winnipeg MB',
        'WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada',
        '18 km'
      ],

      [
        'August 14, 2026',
        'Physio Clinic, Winnipeg MB',
        'WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada',
        '12 km'
      ]
    ],

    taxi: [
      [
        'August 12, 2026',
        '10 Main St, Winnipeg MB',
        'HSC Winnipeg Women’s Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada',
        'Bus',
        '$3.50'
      ],

      [
        'August 13, 2026',
        '25 Furby St, Winnipeg MB R3C2A2, Canada',
        '440 Edmonton St, Winnipeg MB R3B 2M4, Canada',
        'Taxi',
        '$15.00'
      ],

      [
        'August 15, 2026',
        '100 Portage Ave, Winnipeg MB',
        'HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada',
        'Taxi',
        '$11.00'
      ]
    ]
  }
};


/* ============================================================
   HEADERS
============================================================ */

const headers = {

  prescription: [
    'Drug Name',
    'Prescription Date',
    'Date Purchased',
    'Healthcare Provider Name',
    'Paid Amount'
  ],

  otc: [
    'Drug Name',
    'Date Purchased',
    'Paid Amount',
    "Seller's Name",
    'Reason for Purchasing'
  ],

  supplies: [
    'Item Purchased',
    'Date Purchased',
    'Was this Prescribed?',
    'Healthcare Provider Name',
    'Paid Amount',
    "Seller's Name"
  ],

  parking: [
    'Address of Healthcare Provider/Medical Facility',
    'Date',
    'Paid Amount',
    'Meter Used?',
    'Meter Number'
  ],

  mileage: [
    'Appointment Date',
    'Address of Healthcare Provider/Medical Facility',
    'Address of Workplace',
    'Number of km (Round Trip)'
  ],

  taxi: [
    'Appointment Date',
    'Address of Starting Point',
    'Address of Healthcare Provider/Medical Facility',
    'Bus or Taxi (indicate one)',
    'Total Fare Paid'
  ]
};


/* ============================================================
   FORM FIELD DEFINITIONS
============================================================ */

const fieldDefinitions = {

  prescription: [
    'Drug Name',
    'Prescription Date',
    'Date Purchased',
    'Healthcare Provider Name',
    'Paid Amount'
  ],

  otc: [
    'Drug Name',
    'Date Purchased',
    'Paid Amount',
    "Seller's Name",
    'Reason for Purchasing'
  ],

  supplies: [
    'Item Purchased',
    'Date Purchased',
    'Was this Prescribed?',
    'Healthcare Provider Name',
    'Paid Amount',
    "Seller's Name"
  ],

  parking: [
    'Address of Healthcare Provider/Medical Facility',
    'Date',
    'Paid Amount',
    'Meter Used?',
    'Meter Number'
  ],

  mileage: [
    'Appointment Date',
    'Address of Healthcare Provider/Medical Facility',
    'Address of Workplace',
    'Number of km (Round Trip)'
  ],

  taxi: [
    'Appointment Date',
    'Address of Starting Point',
    'Address of Healthcare Provider/Medical Facility',
    'Bus or Taxi (indicate one)',
    'Total Fare Paid'
  ]
};


/* ============================================================
   CURRENT DATASET
============================================================ */

let currentDataset = 'default';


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

        Medical &amp; Travel Expense<br>
        Request

        <div class="badge">
          Claim No. ${data.claimNo}
        </div>

      </div>

    </header>
  `;
}


/* ============================================================
   TABLE
============================================================ */

function createTable(type, rows) {

  if (!rows || rows.length === 0) {
    return '';
  }

  return `
    <table>

      <thead>

        <tr>

          ${headers[type]
            .map(
              heading => `<th>${heading}</th>`
            )
            .join('')}

          <th class="action-column no-print">
            Action
          </th>

        </tr>

      </thead>

      <tbody>

        ${rows
          .map(
            (row, index) => `

              <tr>

                ${row
                  .map(
                    value => `
                      <td>
                        ${value || '&nbsp;'}
                      </td>
                    `
                  )
                  .join('')}

                <td class="action-cell no-print">

                  <button
                    class="delete-expense"
                    data-type="${type}"
                    data-index="${index}"
                    type="button"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            `
          )
          .join('')}

      </tbody>

    </table>
  `;
}


/* ============================================================
   SECTION
============================================================ */

function createSection(
  title,
  type,
  rows,
  note = ''
) {

  if (!rows || rows.length === 0) {
    return '';
  }

  return `
    <section class="section">

      <h2>${title}</h2>

      ${
        note
          ? `<div class="note">${note}</div>`
          : ''
      }

      ${createTable(type, rows)}

    </section>
  `;
}


/* ============================================================
   FOOTER
============================================================ */

function createFooter(
  data,
  pageNumber,
  totalPages
) {

  return `
    <footer class="print-footer">

      <span>
        Worker App ID: ${data.appId}
      </span>

      <span class="footer-right">

        Submitted: ${data.submitted}<br>

        Page ${pageNumber} of ${totalPages}

      </span>

    </footer>
  `;
}


/* ============================================================
   CREATE PAGE
============================================================ */

function createPage(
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
   CREATE CONTENT BLOCKS
============================================================ */

function createBlocks(data) {

  const blocks = [];

  blocks.push(`
    <p class="intro">

      <span class="worker-name">
        ${data.worker}
      </span>

      requested reimbursement for the following
      medical and/or travel expenses:

    </p>
  `);


  blocks.push(
    createSection(
      'Prescription Drugs',
      'prescription',
      data.prescription
    )
  );


  blocks.push(
    createSection(
      'Over-the-Counter Drugs',
      'otc',
      data.otc
    )
  );


  blocks.push(
    createSection(
      'Bandages, Braces or Other Medical Supplies',
      'supplies',
      data.supplies
    )
  );


  blocks.push(
    createSection(
      'Parking for Medical Appointments',
      'parking',
      data.parking
    )
  );


  blocks.push(
    createSection(
      'Mileage to Medical Appointments',
      'mileage',
      data.mileage,

      'The WCB will generally reimburse only those transportation costs which are in excess of costs that would be incurred by the worker while travelling to and from work.'
    )
  );


  /*
    Taxi section is always started on a new page.
  */

  if (
    data.taxi &&
    data.taxi.length
  ) {

    blocks.push(
      '<div class="force-new-page"></div>'
    );

    blocks.push(
      createSection(
        'Bus or Taxi Fare for Medical Appointments*',
        'taxi',
        data.taxi,

        '*Note: Pre-approval is required from your WCB representative to claim taxi fare(s).'
      )
    );
  }


  blocks.push(`
    <div class="privacy-note">

      I understand that the Privacy Notice applies to
      the personal information collected in this document.

    </div>
  `);


  return blocks.filter(Boolean);
}


/* ============================================================
   MEASUREMENT CONTAINER
============================================================ */

function createMeasurementContainer() {

  const container =
    document.createElement('div');

  container.style.position = 'absolute';
  container.style.left = '-100000px';
  container.style.top = '0';

  container.style.width = '794px';

  container.style.visibility = 'hidden';

  container.style.pointerEvents = 'none';

  document.body.appendChild(container);

  return container;
}


/* ============================================================
   MEASURE BLOCK
============================================================ */

function measureBlock(
  container,
  block
) {

  container.innerHTML =
    `<div class="page-content">${block}</div>`;

  return container
    .firstElementChild
    .getBoundingClientRect()
    .height;
}


/* ============================================================
   PAGINATION
============================================================ */

function paginate(data) {

  const report =
    document.getElementById(
      'report'
    );

  report.innerHTML = '';


  /*
    A4 = 1123px at 96 DPI.

    Header approximately 150px.
    Footer approximately 45px.
    Page padding approximately 77px.

    This gives us a safe content area.
  */

  const PAGE_CONTENT_HEIGHT = 815;


  const blocks =
    createBlocks(data);


  const measureContainer =
    createMeasurementContainer();


  const pages = [];

  let currentPage = [];

  let currentHeight = 0;


  function pushPage() {

    if (
      currentPage.length > 0
    ) {

      pages.push(
        currentPage
      );

    }

    currentPage = [];
    currentHeight = 0;
  }


  /*
    Split a section table into smaller
    sections when it is too large.
  */

  function splitTableBlock(block) {

    const wrapper =
      document.createElement('div');

    wrapper.innerHTML =
      block;

    const section =
      wrapper.firstElementChild;


    if (!section) {
      return [block];
    }


    const table =
      section.querySelector('table');


    if (!table) {
      return [block];
    }


    const bodyRows =
      Array.from(
        table.querySelectorAll(
          'tbody tr'
        )
      );


    if (
      bodyRows.length <= 1
    ) {
      return [block];
    }


    const heading =
      section.querySelector(
        'h2'
      )?.outerHTML || '';


    const note =
      section.querySelector(
        '.note'
      )?.outerHTML || '';


    const tableHead =
      table.querySelector(
        'thead'
      )?.innerHTML || '';


    const result = [];

    let rows = [];


    bodyRows.forEach(
      row => {

        const testRows =
          [
            ...rows,
            row.outerHTML
          ];


        const testBlock = `
          <section class="section">

            ${heading}

            ${note}

            <table>

              <thead>
                ${tableHead}
              </thead>

              <tbody>
                ${testRows.join('')}
              </tbody>

            </table>

          </section>
        `;


        const height =
          measureBlock(
            measureContainer,
            testBlock
          );


        if (
          height > PAGE_CONTENT_HEIGHT &&
          rows.length > 0
        ) {

          result.push(`
            <section class="section">

              ${heading}

              ${note}

              <table>

                <thead>
                  ${tableHead}
                </thead>

                <tbody>
                  ${rows.join('')}
                </tbody>

              </table>

            </section>
          `);


          rows = [
            row.outerHTML
          ];

        } else {

          rows = testRows;

        }

      }
    );


    if (rows.length > 0) {

      result.push(`
        <section class="section">

          ${heading}

          ${note}

          <table>

            <thead>
              ${tableHead}
            </thead>

            <tbody>
              ${rows.join('')}
            </tbody>

          </table>

        </section>
      `);

    }


    return result;
  }


  /*
    Process every content block.
  */

  blocks.forEach(
    block => {

      /*
        Force taxi section to a new page.
      */

      if (
        block.includes(
          'force-new-page'
        )
      ) {

        pushPage();

        return;
      }


      const height =
        measureBlock(
          measureContainer,
          block
        );


      /*
        Block fits.
      */

      if (
        currentHeight + height
        <= PAGE_CONTENT_HEIGHT
      ) {

        currentPage.push(
          block
        );

        currentHeight +=
          height;

        return;
      }


      /*
        Try splitting large tables.
      */

      const pieces =
        splitTableBlock(
          block
        );


      /*
        If splitting did not help,
        move the entire block.
      */

      if (
        pieces.length === 1 &&
        pieces[0] === block
      ) {

        pushPage();

        currentPage.push(
          block
        );

        currentHeight =
          height;

        return;
      }


      /*
        Add each table piece.
      */

      pieces.forEach(
        piece => {

          const pieceHeight =
            measureBlock(
              measureContainer,
              piece
            );


          if (
            currentHeight +
            pieceHeight >
            PAGE_CONTENT_HEIGHT &&
            currentPage.length
          ) {

            pushPage();

          }


          currentPage.push(
            piece
          );

          currentHeight +=
            pieceHeight;

        }
      );

    }
  );


  /*
    Add final page.
  */

  pushPage();


  /*
    Remove measurement container.
  */

  measureContainer.remove();


  /*
    Make sure there is at least
    one page.
  */

  if (pages.length === 0) {

    pages.push([]);

  }


  const totalPages =
    pages.length;


  /*
    Render final pages.
  */

  pages.forEach(
    (pageBlocks, index) => {

      report.insertAdjacentHTML(
        'beforeend',

        createPage(
          data,
          pageBlocks.join(''),
          index + 1,
          totalPages
        )
      );

    }
  );
}


/* ============================================================
   RENDER
============================================================ */

function render(data) {

  requestAnimationFrame(
    () => {

      paginate(data);

    }
  );
}


/* ============================================================
   EXPENSE INPUT FIELDS
============================================================ */

function renderExpenseFields(
  type
) {

  const container =
    document.getElementById(
      'expenseFields'
    );


  if (!container) {
    return;
  }


  container.innerHTML =
    fieldDefinitions[type]
      .map(
        (field, index) => `

          <label class="expense-field">

            <span>
              ${field}
            </span>

            <input
              id="expenseField${index}"
              type="text"
              placeholder="${field}"
            >

          </label>

        `
      )
      .join('');
}


/* ============================================================
   ADD EXPENSE
============================================================ */

function addExpense() {

  const typeElement =
    document.getElementById(
      'expenseType'
    );


  if (!typeElement) {
    return;
  }


  const type =
    typeElement.value;


  const values =
    fieldDefinitions[type]
      .map(
        (_, index) => {

          const input =
            document.getElementById(
              `expenseField${index}`
            );

          return input
            ? input.value.trim()
            : '';

        }
      );


  /*
    Don't add an empty row.
  */

  if (
    values.every(
      value => value === ''
    )
  ) {

    alert(
      'Please enter at least one value.'
    );

    return;
  }


  datasets[currentDataset][type]
    .push(values);


  /*
    Clear inputs.
  */

  values.forEach(
    (_, index) => {

      const input =
        document.getElementById(
          `expenseField${index}`
        );

      if (input) {
        input.value = '';
      }

    }
  );


  render(
    datasets[currentDataset]
  );
}


/* ============================================================
   DELETE EXPENSE
============================================================ */

function deleteExpense(
  type,
  index
) {

  const rows =
    datasets[currentDataset][type];


  if (
    !rows ||
    index < 0 ||
    index >= rows.length
  ) {
    return;
  }


  rows.splice(
    index,
    1
  );


  render(
    datasets[currentDataset]
  );
}


/* ============================================================
   DATASET CHANGE
============================================================ */

const datasetSelect =
  document.getElementById(
    'datasetSelect'
  );


if (datasetSelect) {

  datasetSelect.addEventListener(
    'change',
    event => {

      currentDataset =
        event.target.value;

      render(
        datasets[currentDataset]
      );

    }
  );
}


/* ============================================================
   EXPENSE TYPE CHANGE
============================================================ */

const expenseType =
  document.getElementById(
    'expenseType'
  );


if (expenseType) {

  expenseType.addEventListener(
    'change',
    event => {

      renderExpenseFields(
        event.target.value
      );

    }
  );
}


/* ============================================================
   ADD BUTTON
============================================================ */

const addExpenseBtn =
  document.getElementById(
    'addExpenseBtn'
  );


if (addExpenseBtn) {

  addExpenseBtn.addEventListener(
    'click',
    addExpense
  );
}


/* ============================================================
   DELETE BUTTONS
============================================================ */

const report =
  document.getElementById(
    'report'
  );


if (report) {

  report.addEventListener(
    'click',
    event => {

      const button =
        event.target.closest(
          '.delete-expense'
        );


      if (!button) {
        return;
      }


      deleteExpense(
        button.dataset.type,
        Number(
          button.dataset.index
        )
      );

    }
  );
}


/* ============================================================
   PRINT
============================================================ */

const printBtn =
  document.getElementById(
    'printBtn'
  );


if (printBtn) {

  printBtn.addEventListener(
    'click',
    () => {

      window.print();

    }
  );
}


/* ============================================================
   INITIAL LOAD
============================================================ */

renderExpenseFields(
  'prescription'
);

render(
  datasets.default
);