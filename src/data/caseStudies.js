// Extended case-study content, kept separate from the project catalogue so the
// existing cards and routes continue to work with the same project data.
//
// Status labels used below:
//   Implemented — verified in the repository/current build
//   Partial     — implemented, but an external or end-to-end path is not verified
//   Prototype   — working demonstration, not production-complete
//   Planned     — documented intention, not implemented

export const caseStudies = {
  propertychain: {
    tagline:
      'A blockchain-enabled rental-management Progressive Web App for property workflows in Malawi.',
    projectType: 'Progressive Web App',
    roleLabel: 'Independent developer',
    overview: [
      'PropertyChain is a blockchain-enabled rental-management Progressive Web Application built around three roles: administrator, landlord, and tenant. It combines a React/Vite client with Firebase Authentication and Cloud Firestore, IPFS-based document storage, and an Ethereum-compatible smart-contract workflow for rental agreements.',
      'The repository contains role-specific dashboards, property and request workflows, tenant preference scoring, document evidence handling, and a substantial automated test record. The project is still a prototype: several external integrations are implemented or partially verified, but production deployment and live end-to-end blockchain/IPFS operation are not claimed.',
    ],
    problem: [
      'Property rental records are often fragmented across messages, paper documents, and disconnected spreadsheets. Tenants cannot easily verify property or agreement details, landlords manage requests across separate channels, and disputes lack a durable evidence trail.',
      'Existing blockchain property systems tend to focus on sales or land registration rather than everyday rental workflows such as listing review, tenant requests, agreement confirmation, notifications, and dispute evidence.',
    ],
    objectives: [
      'Provide a responsive PWA for administrators, landlords, and tenants.',
      'Implement Firebase Authentication and role-based access to dashboard areas.',
      'Support property listings with images, availability, and ownership documents.',
      'Store selected documents through IPFS and retain content identifiers for integrity checks.',
      'Provide a smart-contract workflow for rental-agreement confirmation and verification.',
      'Support rental requests, status updates, communication, and notifications.',
      'Add evidence and dispute records that improve traceability.',
      'Test validation, rules, and selected workflows while distinguishing executed tests from manual or unverified cases.',
    ],
    role: {
      summary:
        'Independent developer for this prototype. The portfolio catalogue describes the project as independently developed and still in progress.',
      contributions: [
        'Built the React/Vite PWA shell, role-aware routing, and administrator, landlord, and tenant dashboards.',
        'Implemented Firebase Authentication and Firestore-backed services for profiles, properties, requests, agreements, notifications, and settings.',
        'Added tenant preference validation and recommendation scoring, with boundary-case tests.',
        'Implemented IPFS document handling and evidence-integrity helpers, tested against an injected local gateway.',
        'Integrated an Ethereum-compatible rental-agreement contract path with Ethers.js and Hardhat tooling.',
        'Recorded automated test results and an explicit Chapter V traceability boundary in the repository documentation.',
      ],
    },
    technologies: [
      'React 19',
      'Vite 8',
      'Firebase Auth',
      'Cloud Firestore',
      'IPFS / Pinata',
      'Solidity ^0.8.20',
      'Hardhat 3',
      'Ethers.js 6',
      'Tailwind CSS 4',
      'vite-plugin-pwa',
      'Node test runner',
      'Firebase Emulators',
    ],
    technologyNote:
      'Firebase manages identity and application records, IPFS addresses document content, and the smart contract records selected agreement evidence. These services serve different purposes and are not treated as interchangeable proof of ownership.',
    architecture: {
      summary:
        'A layered hybrid architecture: a React PWA on the client, Firebase for identity and application data, IPFS for content-addressed documents, and an Ethereum-compatible contract for agreement evidence.',
      layers: [
        {
          title: 'Client PWA',
          detail:
            'React 19 and Vite render role-specific dashboards. Context providers manage authentication, notifications, toasts, and PWA state; service modules isolate Firebase, IPFS, wallet, and recommendation logic.',
        },
        {
          title: 'Firebase layer',
          detail:
            'Firebase Authentication supplies identities. Cloud Firestore stores profiles, properties, requests, agreements, notifications, and settings. Security rules and emulator tests cover selected access boundaries.',
        },
        {
          title: 'Decentralized storage',
          detail:
            'Selected property and evidence documents are uploaded through the configured IPFS/Pinata workflow. The application retains content identifiers and metadata so retrieval and integrity can be checked later.',
        },
        {
          title: 'Blockchain evidence',
          detail:
            'A Solidity rental-agreement contract is compiled with Hardhat and interacted with through Ethers.js. The repository records contract compilation and wallet-state handling, but a full live Sepolia signing flow is not verified in the recorded tests.',
        },
      ],
      workflow: [
        {
          title: 'Account and role setup',
          description:
            'A user signs up or signs in, then receives an administrator, landlord, or tenant experience from the role-aware dashboard router.',
        },
        {
          title: 'Property publication and review',
          description:
            'Landlords create and maintain listings with images and supporting documents. Administrator views support property review and moderation.',
        },
        {
          title: 'Discovery and request',
          description:
            'Tenants browse and search properties, save preferences, and receive recommendation scoring. A tenant can submit a rental request for a listing.',
        },
        {
          title: 'Agreement and evidence',
          description:
            'Approved requests move toward an agreement record. Where configured, wallet and smart-contract steps record verification metadata. Supporting documents can be stored through IPFS with integrity metadata.',
        },
        {
          title: 'Notifications and dashboards',
          description:
            'Role dashboards surface property, request, agreement, and notification state, with loading, empty, success, and error handling.',
        },
      ],
    },
    features: [
      {
        title: 'Role-based dashboards',
        detail:
          'Separate administrator, landlord, and tenant experiences are selected from the authenticated profile role.',
        status: 'Implemented',
      },
      {
        title: 'Property listing and search',
        detail:
          'Landlords manage listings; tenants browse details, search, and review property information before requesting.',
        status: 'Implemented',
      },
      {
        title: 'Tenant preferences and recommendations',
        detail:
          'Budget and bedroom preferences are validated before they are saved or used by the recommendation scoring service.',
        status: 'Implemented',
      },
      {
        title: 'Rental request and agreement workflow',
        detail:
          'Request and agreement records exist in the application flow. Wallet and on-chain confirmation are only partially verified.',
        status: 'Partial',
      },
      {
        title: 'IPFS document evidence',
        detail:
          'Retrieval, CID validation, and failure handling are covered by local tests. A real Pinata gateway and production IPFS retrieval were not contacted.',
        status: 'Partial',
      },
      {
        title: 'PWA and offline interface',
        detail:
          'The Vite PWA plugin, offline banner, and status panel are implemented. Full install and offline behaviour were not part of the recorded test scope.',
        status: 'Implemented',
      },
      {
        title: 'Notifications',
        detail:
          'Notification services and dashboard surfaces are present. Push delivery was not verified in the recorded automated results.',
        status: 'Partial',
      },
      {
        title: 'Administrator review and settings',
        detail:
          'Administrator views support property review, monitoring of application records, and user settings.',
        status: 'Implemented',
      },
    ],
    screenshots: [
      {
        label: 'Landlord dashboard',
        image: 'images/propertychain.png',
        caption:
          'Landlord dashboard preview from the portfolio catalogue, showing the property-management workspace.',
      },
      {
        label: 'Tenant dashboard',
        image: 'images/propertychain-tenant-dashboard.png',
        caption:
          'Tenant role dashboard captured in the project test evidence (ST01).',
      },
      {
        label: 'Administrator property review',
        image: 'images/propertychain-admin-review.png',
        caption:
          'Administrator property-review screen captured in the project test evidence (ST02).',
      },
      {
        label: 'Property form',
        image: 'images/propertychain-property-form.png',
        caption:
          'Property editing form captured during functional test evidence (FT05).',
      },
      {
        label: 'Property search',
        image: 'images/propertychain-property-search.png',
        caption:
          'Property search and listing view captured during functional test evidence (FT07).',
      },
      {
        label: 'Wallet connection state',
        image: 'images/propertychain-wallet-state.png',
        caption:
          'Wallet-disconnected state captured in the project test evidence (BI02).',
      },
      {
        label: 'Sign-in screen',
        image: 'images/propertychain-login.png',
        caption:
          'Role-aware sign-in screen captured in the project frontend test evidence (UT01).',
      },
      {
        label: 'Property created',
        image: 'images/propertychain-property-created.png',
        caption:
          'Property-creation confirmation captured against the local emulator (IT03).',
      },
      {
        label: 'Tenant preferences saved',
        image: 'images/propertychain-preferences-saved.png',
        caption:
          'Saved tenant-preference state captured in the frontend test evidence (UT17).',
      },
      {
        label: 'Property form validation',
        image: 'images/propertychain-form-validation.png',
        caption:
          'Property-form validation feedback captured in the frontend test evidence (VT08).',
      },
    ],
    challenges: [
      {
        title: 'Keeping records and evidence boundaries clear',
        detail:
          'Firebase records, IPFS content identifiers, and blockchain transactions answer different questions. The implementation and documentation separate application data, content integrity, and agreement evidence instead of implying that one proves legal ownership.',
      },
      {
        title: 'Validating distributed-storage failure paths',
        detail:
          'IPFS retrieval and CID validation were tested with an injected local fake gateway, including unknown and malformed identifiers, so the UI can fail safely without contacting a live provider.',
      },
      {
        title: 'Blockchain bundle size',
        detail:
          'The production build passes, but the blockchain-service chunk exceeds Vite\'s 500 kB advisory. Further code-splitting is a documented follow-up rather than a completed optimisation.',
      },
      {
        title: 'Separating executed tests from planned coverage',
        detail:
          'The Chapter V record distinguishes 21 narrowly mapped Stage 1 cases from manual and not-run cases. Later local runs added Node, Firestore Rules, and Auth Emulator results without claiming full end-to-end completion.',
      },
    ],
    testing: {
      summary:
        'Results below are taken from the repository\'s Chapter V test record dated 22 November 2026. They are local test results, not a production-readiness claim.',
      results: [
        {
          label: 'Node test suite',
          result: '61 passed, 0 failed, 0 skipped.',
        },
        {
          label: 'Firestore Rules Emulator',
          result: '36 passed, 0 failed on the local demo-propertychain emulator.',
        },
        {
          label: 'Auth Emulator',
          result: '3 passed, 0 failed using synthetic accounts; API-level only.',
        },
        {
          label: 'Production build',
          result:
            'Passed. The 621.66 kB blockchain-service chunk triggered Vite\'s 500 kB advisory.',
        },
        {
          label: 'Manual browser smoke',
          result:
            'Tenant signup/profile/dashboard, reload, sign-out/sign-in, blank-field feedback, and wrong-password feedback passed against local emulators. Google auth and broader role flows were not tested.',
        },
        {
          label: 'Not executed',
          result:
            'Functions Emulator, live Firebase project, Pinata/IPFS network, wallet, and Sepolia deployment/signing were not run.',
        },
      ],
      note:
        'The repository\'s Stage 1 record maps 21 explicit Chapter V cases and leaves 94 cases outside that execution record. The automated total is not equivalent to 100 of 115 Chapter V cases.',
    },
    limitations: [
      'The project is a prototype, not a production-deployed rental platform.',
      'Live Firebase, Pinata/IPFS, wallet, and Sepolia flows were not verified end-to-end.',
      'CIDs and hashes can support integrity checks but do not establish legal ownership or document authenticity.',
      'The blockchain service bundle exceeds Vite\'s advisory limit.',
      'Google authentication and broader role workflows remain manual or unverified.',
    ],
    future: [
      'Complete and verify live Firebase Functions, IPFS/Pinata, and wallet/Sepolia flows.',
      'Expand end-to-end role and browser coverage, including Google authentication.',
      'Code-split blockchain services to reduce the production bundle advisory.',
      'Add production security-rule review, monitoring, and deployment documentation.',
    ],
    linksNote:
      'No public repository or live demo URL is currently recorded for PropertyChain in the portfolio catalogue.',
  },

  pcsirm: {
    tagline:
      'A Flask-based security incident response and monitoring prototype for a blockchain-enabled rental platform concept.',
    projectType: 'Security monitoring platform',
    roleLabel: 'Independent developer',
    overview: [
      'PropertyChain Security Incident Response and Monitoring (PCSIRM) is a Flask web application for recording security events, evaluating detection rules, managing incidents and evidence, running controlled simulations, and producing reports. It was developed as a university project around the security-monitoring needs of the PropertyChain concept.',
      'The application includes administrator and security-analyst roles, a SQLite-backed service layer, Jinja templates, role-aware routes, CSRF protection, evidence hashing, and a pytest suite. Firebase and Ethereum monitoring adapters are intentionally shown as planned and disconnected; the simulations generate local records only.',
    ],
    problem: [
      'Security events, incident notes, evidence, and response decisions are often spread across separate tools. That makes repeated alerts, investigation history, chain-of-custody, and reporting difficult to reconstruct.',
      'The PropertyChain concept introduces authentication, document, and blockchain-related events. PCSIRM explores how those events could be monitored and managed in one controlled environment without pretending that external production integrations already exist.',
    ],
    objectives: [
      'Record and manage security events with severity and classification.',
      'Identify suspicious activity through configurable detection rules.',
      'Generate and track alerts from matching events.',
      'Support structured incident creation, assignment, investigation, and timelines.',
      'Register evidence, store files safely, and verify integrity with SHA-256.',
      'Run controlled, local security simulations.',
      'Track monitoring sources and response recommendations.',
      'Generate filtered reports and CSV exports with role-based access control.',
    ],
    role: {
      summary:
        'Independent developer for this university prototype. The application, database schema, service layer, templates, and tests are contained in one repository.',
      contributions: [
        'Designed the Flask application structure, SQLite schema, route blueprints, and service layer.',
        'Implemented administrator and security-analyst roles with session security, CSRF protection, and role-based authorization.',
        'Built event ingestion, configurable detection rules, alert generation, incident timelines, and response recommendations.',
        'Implemented evidence upload and custody tracking with SHA-256 integrity verification, storing evidence outside the public web directory.',
        'Added controlled simulation scenarios and a monitoring-source registry that does not fabricate external connections.',
        'Built filtered reports and CSV exports, with spreadsheet-formula injection protections.',
        'Wrote a pytest suite with temporary databases and a development-database isolation guard.',
      ],
    },
    technologies: [
      'Python 3.12',
      'Flask 3.1.3',
      'SQLite',
      'Jinja2',
      'HTML5',
      'CSS3',
      'JavaScript',
      'pytest',
      'python-dotenv',
      'Werkzeug',
    ],
    technologyNote:
      'Firebase, Ethereum, and blockchain monitoring are represented as planned sources only. No live Firebase or Ethereum adapter is connected in the default configuration.',
    architecture: {
      summary:
        'A server-rendered Flask application with a service-oriented backend and SQLite persistence. Templates and browser JavaScript provide the interface; evidence files are kept outside the public web root.',
      layers: [
        {
          title: 'Browser interface',
          detail:
            'Jinja2 templates render dashboards, event, incident, evidence, simulation, source, report, and settings pages. Browser-side JavaScript supports interactions such as confirmations and dynamic form behaviour.',
        },
        {
          title: 'Flask routes and services',
          detail:
            'Blueprints cover authentication, dashboard, events, detection rules, incidents, monitoring sources, simulations, reports, and settings. Services contain the workflow and database logic, with shared authorization and response helpers.',
        },
        {
          title: 'SQLite persistence',
          detail:
            'A schema initializes users, events, rules, executions, alerts, incidents, timelines, evidence, custody, simulations, monitoring sources, recommendations, and audit records. Tests use temporary databases.',
        },
        {
          title: 'Controlled integrations',
          detail:
            'Firebase and Ethereum sources are registered as planned/not connected. Simulations create local events only; response recommendations are recorded but do not execute containment.',
        },
      ],
      workflow: [
        {
          title: 'Authenticate',
          description:
            'An administrator or security analyst signs in through a CSRF-protected session and receives role-appropriate navigation.',
        },
        {
          title: 'Capture events',
          description:
            'Events are recorded manually, through validated ingestion, or through a controlled simulation. Each event carries severity and a REAL, SIMULATED, or TEST classification.',
        },
        {
          title: 'Evaluate and alert',
          description:
            'Enabled detection rules evaluate event type, source, count, and time window in the same transaction as the event write. Matches create alerts and execution history.',
        },
        {
          title: 'Investigate',
          description:
            'An incident is created, assigned, and tracked through status changes and a timeline. Evidence can be registered or uploaded with a SHA-256 digest and custody record.',
        },
        {
          title: 'Recommend and report',
          description:
            'Authorized users record response recommendations. Reports filter events, incidents, alerts, sources, simulations, evidence, and audit records, and export matching rows to CSV.',
        },
      ],
    },
    features: [
      {
        title: 'Security dashboard',
        detail:
          'Summarises events, incidents, alerts, monitoring sources, and recent activity.',
        status: 'Implemented',
      },
      {
        title: 'Event management',
        detail:
          'Records REAL, SIMULATED, and TEST events with severity and classification, while keeping test and simulated records distinct.',
        status: 'Implemented',
      },
      {
        title: 'Detection rules and alerts',
        detail:
          'Configurable rules evaluate event type, source, threshold, and time window, with execution history and duplicate-alert suppression.',
        status: 'Implemented',
      },
      {
        title: 'Incident management',
        detail:
          'Incidents support creation, assignment, status tracking, investigation notes, and timeline records.',
        status: 'Implemented',
      },
      {
        title: 'Evidence integrity',
        detail:
          'Uploaded evidence is stored outside the public web directory, hashed with SHA-256, and tracked in custody history. This detects changed bytes but is not malware scanning or an external signature.',
        status: 'Implemented',
      },
      {
        title: 'Controlled simulations',
        detail:
          'Nine built-in scenarios generate local SIMULATED events that pass through the same detection evaluator. They do not contact PropertyChain or execute containment.',
        status: 'Implemented',
      },
      {
        title: 'Monitoring sources',
        detail:
          'A registry tracks source type, mode, connection status, and check history. Planned or simulated sources cannot be marked connected manually.',
        status: 'Implemented',
      },
      {
        title: 'Reports and CSV export',
        detail:
          'Filtered reports cover events, incidents, rules, alerts, sources, simulations, evidence, recommendations, and audit records. CSV export protects against formula-like cells.',
        status: 'Implemented',
      },
      {
        title: 'Role-based access and CSRF',
        detail:
          'Administrator and analyst permissions are enforced in routes and services, with session hardening and CSRF validation on state-changing requests.',
        status: 'Implemented',
      },
      {
        title: 'Live Firebase/Ethereum adapters',
        detail:
          'The default configuration keeps these sources planned and disconnected. No production adapter is registered.',
        status: 'Planned',
      },
    ],
    screenshots: [
      {
        label: 'Security dashboard',
        image: 'images/pcsirm-security-dashboard.png',
        caption:
          'Dashboard summarising security events, incidents, alerts, and monitoring sources.',
      },
      {
        label: 'Security events',
        image: 'images/pcsirm-security-events.png',
        caption:
          'Event list with severity and REAL, SIMULATED, or TEST classification.',
      },
      {
        label: 'Incident management',
        image: 'images/pcsirm-incident-management.png',
        caption:
          'Incident workspace for assignment, investigation, status, and timeline records.',
      },
      {
        label: 'Detection rules',
        image: 'images/pcsirm-detection-rules.png',
        caption:
          'Configurable detection rules and their evaluation settings.',
      },
      {
        label: 'Monitoring sources',
        image: 'images/pcsirm-monitoring-sources.png',
        caption:
          'Monitoring-source registry showing planned, simulated, and connection states.',
      },
      {
        label: 'Sign-in page',
        image: 'images/pcsirm-sign-in.png',
        caption:
          'CSRF-protected sign-in screen for the administrator and security-analyst roles.',
      },
    ],
    challenges: [
      {
        title: 'Preventing test data from touching development records',
        detail:
          'The pytest fixtures create temporary SQLite databases for each app, and an autouse guard compares the development database timestamp and protected table rows before and after the session.',
      },
      {
        title: 'Making simulations safe and honest',
        detail:
          'Simulation scenarios write local events and use the normal detection pipeline, but never send network traffic, contact PropertyChain, or execute containment.',
      },
      {
        title: 'Evidence integrity without overclaiming',
        detail:
          'SHA-256 verification detects changes to stored evidence bytes. The documentation explicitly states that it is not malware scanning, a digital signature, or proof of document authenticity.',
      },
      {
        title: 'Role enforcement across routes and services',
        detail:
          'Permissions are checked in routes and again in service functions, with tests covering direct HTTP calls, service calls, CSRF failures, and absence of database writes for rejected actions.',
      },
    ],
    testing: {
      summary:
        'The repository contains a pytest suite across 11 test modules. The suite uses temporary SQLite databases and never the development database. A local run on 30 November 2026 passed completely.',
      results: [
        {
          label: 'pytest suite',
          result:
            '161 passed, 0 failed in 708.41 seconds, using the project virtual environment on 30 November 2026.',
        },
        {
          label: 'Coverage areas',
          result:
            'Authentication and CSRF, role authorization, detection rules, evidence and custody, incident creation/assignment/workflows, reports, settings, simulations, monitoring sources, and development-database isolation.',
        },
        {
          label: 'External integrations',
          result:
            'No live Firebase or Ethereum adapter is registered. Manual source polling records unavailable rather than fabricating success.',
        },
      ],
      note:
        'The test suite asserts application behaviour against temporary databases. It does not certify production deployment, live monitoring integrations, malware detection, or external cryptographic signatures.',
    },
    limitations: [
      'No verified live Firebase integration is connected.',
      'No verified Ethereum or blockchain monitoring adapter is connected.',
      'Simulations are local and do not affect PropertyChain.',
      'Response recommendations are recorded but automatic containment is not implemented.',
      'SHA-256 verification is an integrity check, not malware scanning or a digital signature.',
      'Production deployment and live monitoring require additional configuration and security testing.',
    ],
    future: [
      'Implement and verify Firebase and Ethereum monitoring adapters outside the default simulated configuration.',
      'Add approved containment integrations with explicit safety controls.',
      'Add malware scanning and external digital-signature verification where appropriate.',
      'Complete production deployment hardening and independent security testing.',
    ],
  },

  'nyumba-za-rent': {
    tagline:
      'A rental-property marketplace for Malawi with landlord, client, and administrator workflows.',
    projectType: 'Flask REST API + web client',
    roleLabel: 'Collaborative team project',
    overview: [
      'Nyumba za Rent ("Houses for Rent") is a rental-property marketplace for Malawi. Landlords advertise houses, clients browse and save favourites, send enquiries, and record rent payments, while administrators verify accounts and approve listings.',
      'The system is a Flask REST API that also serves a responsive Bootstrap 5 multi-page web client, backed by a MySQL/MariaDB database through SQLAlchemy. It uses stateless JWTs, role-based access control, an approval workflow, and a documented pytest suite.',
    ],
    problem: [
      'Rental listing, enquiry, payment, and verification activities are often handled through informal channels. Landlords need a credible place to advertise, clients need to compare approved listings, and administrators need a way to verify accounts and moderate content.',
      'A shared marketplace needs role separation, an approval path before listings become public, auditable administrative actions, and a data model that can support future mobile clients.',
    ],
    objectives: [
      'Provide a three-role marketplace for administrators, landlords, and clients.',
      'Let landlords create and manage listings with photos and availability.',
      'Require administrator verification of landlords and approval of listings.',
      'Let clients browse, filter, save favourites, and send enquiries.',
      'Record rent-payment activity with a pluggable gateway abstraction.',
      'Provide administrative moderation and an activity audit log.',
      'Secure the API with JWT authentication, role guards, and ownership checks.',
      'Support the API with an automated pytest suite and a MySQL-only test database.',
    ],
    role: {
      summary:
        'Collaborative team project. The repository history identifies multiple contributors; my verified authored commit is "Implement Google authentication and user settings."',
      contributions: [
        'Implemented Google authentication support in the Flask authentication routes.',
        'Extended the user model and settings behaviour, including profile fields and account settings.',
        'Updated admin and property routes to support the new account/settings flows.',
        'Added and extended tests in test_auth.py, test_admin.py, test_settings.py, and test_uploads.py.',
        'Added the user-settings database migration.',
        'The verified commit changed 12 files with 1,130 insertions and 104 deletions. Other modules were contributed by teammates.',
      ],
    },
    technologies: [
      'Python 3.12',
      'Flask 3.0',
      'Flask-SQLAlchemy',
      'SQLAlchemy 2.0',
      'Flask-JWT-Extended',
      'MySQL / MariaDB',
      'Bootstrap 5.3',
      'Vanilla JavaScript',
      'Supabase Storage (optional)',
      'pytest',
    ],
    technologyNote:
      'The frontend is intentionally framework-free and served by the same Flask process as the API. MySQL/MariaDB is required; the configuration refuses to silently fall back to SQLite.',
    architecture: {
      summary:
        'A monolithic Flask application with a JSON API, a static multi-page Bootstrap client, and a MySQL/MariaDB database. Storage and payment providers sit behind adapter layers.',
      layers: [
        {
          title: 'Browser client',
          detail:
            'Multi-page HTML, Bootstrap 5, and vanilla JavaScript modules handle authentication state, property browsing, dashboards, favourites, enquiries, payments, and admin actions. API calls use a shared request wrapper with a Bearer JWT.',
        },
        {
          title: 'Flask application',
          detail:
            'An application factory configures SQLAlchemy, JWT, CORS, blueprints, JSON error handlers, and static frontend routes. Shared helpers provide response envelopes, role guards, pagination, and request parsing.',
        },
        {
          title: 'MySQL/MariaDB',
          detail:
            'Seven related tables cover users, properties, property images, favourites, enquiries, payments, and administrative activity. Relationships and foreign keys are enforced through SQLAlchemy and the database.',
        },
        {
          title: 'Pluggable services',
          detail:
            'Storage supports local disk by default or optional Supabase Storage. Payment gateways use a manual-confirmation default, with a mobile-money adapter placeholder.',
        },
      ],
      workflow: [
        {
          title: 'Register and verify',
          description:
            'A landlord or client registers. Landlords begin unverified and must be approved by an administrator before their listings can go live.',
        },
        {
          title: 'Publish a listing',
          description:
            'A verified landlord creates a property with details, rent, photos, and availability. New listings begin pending administrator approval.',
        },
        {
          title: 'Discover and enquire',
          description:
            'Clients browse approved listings, filter results, save favourites, send enquiries, and optionally open a WhatsApp conversation.',
        },
        {
          title: 'Record payment',
          description:
            'Clients create payment records and pay offline by default. Landlords or administrators confirm receipt; the gateway abstraction allows a future provider integration.',
        },
        {
          title: 'Moderate and audit',
          description:
            'Administrators verify landlords, approve or reject listings, moderate users, enquiries, and payments, and review an activity log.',
        },
      ],
    },
    features: [
      {
        title: 'Role-based marketplace',
        detail:
          'Administrator, landlord, client, and guest capabilities are enforced through JWT role guards and ownership checks.',
        status: 'Implemented',
      },
      {
        title: 'Landlord verification and listing approval',
        detail:
          'New landlords are unverified and new listings are pending until an administrator approves them.',
        status: 'Implemented',
      },
      {
        title: 'Property browsing and filters',
        detail:
          'Clients browse approved listings with filters, sorting, pagination, and detailed property pages.',
        status: 'Implemented',
      },
      {
        title: 'Favourites and enquiries',
        detail:
          'Clients can save and remove favourites, send enquiries, and contact landlords through WhatsApp links.',
        status: 'Implemented',
      },
      {
        title: 'Payment records',
        detail:
          'Clients create and cancel payments; landlords and administrators can confirm receipt. Manual confirmation is the default gateway.',
        status: 'Implemented',
      },
      {
        title: 'Image uploads',
        detail:
          'Listing photos use extension allow-lists, size and count limits, secure filenames, and local or Supabase storage adapters.',
        status: 'Implemented',
      },
      {
        title: 'Admin moderation and audit',
        detail:
          'Administrators manage users, verify landlords, approve listings, review enquiries and payments, and read an activity log.',
        status: 'Implemented',
      },
      {
        title: 'Google authentication and user settings',
        detail:
          'Added in my verified commit, alongside model, route, migration, and test updates.',
        status: 'Implemented',
      },
      {
        title: 'Airtel Money integration',
        detail:
          'A gateway abstraction and placeholder exist, but no live Airtel Money provider is connected.',
        status: 'Planned',
      },
    ],
    screenshots: [],
    screenshotsNote:
      'No verified application screenshots for Nyumba za Rent were available in the portfolio or the local repository checkout. The repository itself is linked below as the primary demonstration.',
    challenges: [
      {
        title: 'Keeping the database engine explicit',
        detail:
          'The application refuses to start with a non-MySQL database URL, preventing a silent SQLite fallback that would hide differences from the XAMPP/MySQL deployment.',
      },
      {
        title: 'Role and ownership checks in every workflow',
        detail:
          'Protected routes combine role guards with ownership checks, so a landlord cannot modify another landlord\'s records and clients cannot access administrative collections.',
      },
      {
        title: 'Supporting future clients without a rewrite',
        detail:
          'The API uses consistent JSON envelopes and absolute image URLs so a future Flutter or mobile client can consume the same contract.',
      },
      {
        title: 'Collaborative integration',
        detail:
          'Work was split across contributors. My verified commit integrated Google authentication and user settings into the existing models, admin routes, property routes, payments, and tests.',
      },
    ],
    testing: {
      summary:
        'The design document describes a 133-test pytest suite that runs against a dedicated MySQL test database with per-test schema resets and a temporary upload folder.',
      results: [
        {
          label: 'Documented suite',
          result:
            '133 pytest tests described in DESIGN.md across auth, properties, uploads, favourites/enquiries, payments, admin, and storage.',
        },
        {
          label: 'This review',
          result:
            'The suite was not executed here because it requires a running MySQL/MariaDB test database. The documented result is not presented as a fresh run.',
        },
        {
          label: 'My commit',
          result:
            'Added or extended auth, admin, settings, and upload tests alongside the Google authentication and user-settings implementation.',
        },
        {
          label: 'Live payment provider',
          result:
            'No live Airtel Money or other payment provider was exercised; manual confirmation is the implemented default.',
        },
      ],
      note:
        'The suite is designed for a real MySQL engine rather than an in-memory substitute. Environment-dependent tests should be run in the documented XAMPP/MySQL setup before making deployment claims.',
    },
    limitations: [
      'The JWT token blocklist is in memory, so revocations are lost on restart.',
      'JWTs are stored in localStorage, which carries theoretical XSS exposure despite output escaping.',
      'The development server is for local use; production needs a WSGI server behind HTTPS.',
      'The mobile-money gateway is a placeholder; payments are confirmed manually by default.',
      'MySQL/MariaDB is required, including for the test suite.',
    ],
    future: [
      'Add a Flutter mobile client that consumes the existing API contract.',
      'Implement and verify the Airtel Money gateway and callback flow.',
      'Move token revocation to Redis or a database table.',
      'Add map/distance search, email/SMS notifications, and richer admin analytics.',
      'Introduce schema migrations with Alembic or Flask-Migrate.',
    ],
  },

  studybuddy: {
    tagline:
      'A student study-management PWA for timetables, focused study sessions, reminders, and progress analytics.',
    projectType: 'Progressive Web App + Android shell',
    roleLabel: 'Independent developer',
    overview: [
      'StudyBuddy is a student productivity application for planning classes and study sessions, running Pomodoro-style focus sessions, managing tasks and reminders, and reviewing study progress. It is built with React and Vite, with Firebase Authentication and Cloud Firestore for account and data sync.',
      'The app includes dashboards for study hours, completion rates, streaks, and weekly goals; Recharts views for daily, weekly, and subject-level analytics; a PWA service worker; and a Capacitor Android shell. The repository is marked as implementation available, with manual testing recorded in the project documentation.',
    ],
    problem: [
      'Students balance changing class schedules, independent study, deadlines, and part-time commitments. Without a single place to plan sessions and review progress, study habits become inconsistent and time is difficult to account for.',
      'Generic timers and task lists do not connect a study session to a timetable, subject breakdown, streak, or weekly goal. StudyBuddy brings those activities into one student-focused workflow.',
    ],
    objectives: [
      'Provide a personalized class and study timetable across the week.',
      'Support Pomodoro focus sessions with automatic session saving.',
      'Track study hours, completion rates, streaks, and weekly goals.',
      'Visualize daily, weekly, and subject-level progress.',
      'Manage tasks, reminders, and notifications.',
      'Provide email/password authentication and profile management.',
      'Support offline-friendly local caching alongside cloud sync.',
      'Deliver the experience as a PWA and a Capacitor Android app.',
    ],
    role: {
      summary:
        'Independent developer and designer for the application. The repository contains the React/Vite client, Firebase integration, PWA configuration, Capacitor Android project, and project documentation.',
      contributions: [
        'Built the React/Vite application shell, navigation, authentication screens, and protected routes.',
        'Implemented the dashboard, timetable, Pomodoro timer, tasks, reminders, streaks, weekly goals, profile, and settings views.',
        'Integrated Firebase Authentication and Cloud Firestore, with local caching for offline-friendly behaviour.',
        'Added Recharts analytics for daily study time, weekly progress, and subject distribution.',
        'Configured the PWA service worker and Capacitor Android project, including notification plugins.',
        'Documented the architecture, modules, testing plan, and implementation in the project report.',
      ],
    },
    technologies: [
      'React 18',
      'Vite 7',
      'Firebase Authentication',
      'Cloud Firestore',
      'Firebase Cloud Messaging',
      'Recharts 2',
      'vite-plugin-pwa',
      'Capacitor 6',
      'localStorage',
      'Android',
    ],
    technologyNote:
      'Firebase provides identity, cloud data, messaging, and analytics services. localStorage supports local caching and offline-friendly behaviour, while Capacitor packages the web app for Android.',
    architecture: {
      summary:
        'A React single-page application with Firebase services and local caching, packaged as a PWA and wrapped by Capacitor for Android.',
      layers: [
        {
          title: 'React client',
          detail:
            'React Router pages and reusable components provide authentication, dashboard, timetable, timer, analytics, profile, and settings views. Context providers hold authentication and application state.',
        },
        {
          title: 'Firebase services',
          detail:
            'Firebase Authentication handles email/password accounts. Cloud Firestore stores users, timetables, sessions, tasks, reminders, and settings. Messaging and Analytics support notifications and behaviour insights.',
        },
        {
          title: 'Local cache and PWA',
          detail:
            'localStorage keys provide local persistence for user, sessions, timetable, tasks, reminders, and settings. The PWA service worker supports installation and offline-friendly loading.',
        },
        {
          title: 'Android shell',
          detail:
            'Capacitor wraps the web build in an Android project and supplies local/push notification plugins. The repository includes a debug APK and Android build scripts.',
        },
      ],
      workflow: [
        {
          title: 'Create an account',
          description:
            'A student registers or signs in with email and password, then completes profile details such as name, student ID, course, and year.',
        },
        {
          title: 'Plan the week',
          description:
            'Classes and study sessions are added to a Monday-to-Sunday timetable with summary statistics.',
        },
        {
          title: 'Run a focus session',
          description:
            'The Pomodoro timer supports 25-minute focus periods, short breaks, and a longer break after four cycles. Completed sessions are saved against a subject.',
        },
        {
          title: 'Review progress',
          description:
            'The dashboard and analytics views summarize study hours, completion, streaks, weekly goals, and subject distribution.',
        },
        {
          title: 'Stay on track',
          description:
            'Tasks, reminders, and notification settings help students return to planned study sessions.',
        },
      ],
    },
    features: [
      {
        title: 'Timetable management',
        detail:
          'Class and study sessions are organized across Monday to Sunday with summary statistics.',
        status: 'Implemented',
      },
      {
        title: 'Pomodoro study timer',
        detail:
          'Focus, short-break, and long-break cycles include subject selection and automatic session saving.',
        status: 'Implemented',
      },
      {
        title: 'Dashboard and goals',
        detail:
          'Active reminders, total study hours, completion rates, current/best streaks, weekly goals, and editable targets.',
        status: 'Implemented',
      },
      {
        title: 'Analytics',
        detail:
          'Recharts views cover daily study hours, weekly progress, and subject-wise distribution.',
        status: 'Implemented',
      },
      {
        title: 'Tasks and reminders',
        detail:
          'Tasks, reminders, and notification settings support day-to-day study planning.',
        status: 'Implemented',
      },
      {
        title: 'Authentication and profiles',
        detail:
          'Firebase email/password authentication, password reset, and student profile management.',
        status: 'Implemented',
      },
      {
        title: 'Offline-friendly caching',
        detail:
          'localStorage and Firestore persistence support local access and synchronization. Environment-specific offline behaviour depends on Firebase connectivity.',
        status: 'Implemented',
      },
      {
        title: 'PWA and Android packaging',
        detail:
          'The Vite PWA configuration and Capacitor Android project are present. The repository includes a debug APK, not a signed production release.',
        status: 'Prototype',
      },
      {
        title: 'Push notification delivery',
        detail:
          'Local and FCM notification code exists, with setup documentation. Delivery requires platform configuration and was not independently re-tested in this review.',
        status: 'Partial',
      },
    ],
    screenshots: [
      {
        label: 'Login page',
        image: 'images/studybuddy-login.png',
        caption:
          'StudyBuddy login screen from the portfolio screenshot set.',
      },
      {
        label: 'Registration page',
        image: 'images/studybuddy-registration.png',
        caption:
          'Registration screen with student account fields.',
      },
    ],
    screenshotsNote:
      'The project report also lists dashboard, timetable, analytics, timer, and profile figures. Login and registration screens are included here; the remaining figures were not available as standalone image assets for this case study.',
    challenges: [
      {
        title: 'Coordinating cloud sync with local persistence',
        detail:
          'Firestore persistence and localStorage caching both hold application state. The repository includes explicit offline/error handling and documentation for multi-tab and unavailable-backend warnings observed during development.',
      },
      {
        title: 'Delivering the same experience on web and Android',
        detail:
          'The web app is packaged with Capacitor, while notification behaviour differs between browser and native platforms. Local and push notification code paths are separated in the project.',
      },
      {
        title: 'Turning study sessions into useful analytics',
        detail:
          'Daily, weekly, and subject-level views are derived from saved sessions and timetable data, so the timer is connected to progress reporting rather than acting as a standalone stopwatch.',
      },
      {
        title: 'Keeping the interface usable across devices',
        detail:
          'Responsive layouts, a mobile bottom navigation, and installable PWA behaviour support phones, tablets, and desktop browsers.',
      },
    ],
    testing: {
      summary:
        'The project report documents a manual test plan covering functional, usability, and performance testing. The package.json does not define an automated test script.',
      results: [
        {
          label: 'Documented testing',
          result:
            'Functional, usability, and performance testing are recorded as completed in PROJECT_DOCUMENTATION.md.',
        },
        {
          label: 'Automated suite',
          result:
            'No automated test command is configured in package.json. This review did not re-run Firebase, notification, or Android device flows.',
        },
        {
          label: 'Android build',
          result:
            'A debug APK and Android build scripts are present in the repository; a signed production release is not claimed.',
        },
        {
          label: 'Live deployment',
          result:
            'No live deployment was verified as part of this case-study review.',
        },
      ],
      note:
        'The documented manual results are useful project evidence, but they are not a substitute for a repeatable automated test suite or a production deployment check.',
    },
    limitations: [
      'Firebase configuration and service availability are required for cloud-backed features.',
      'Push notifications require platform-specific setup and device permission.',
      'The Android artifact in the repository is a debug APK, not a signed release.',
      'There is no automated test script in package.json.',
      'Live deployment and production Firebase rules were not verified in this review.',
    ],
    future: [
      'Add automated unit and component tests for timer, timetable, and analytics logic.',
      'Verify FCM push delivery across supported browsers and Android versions.',
      'Create a signed Android release build and document store-readiness checks.',
      'Harden and review production Firestore rules and Firebase configuration.',
      'Run broader accessibility and multi-device usability testing.',
    ],
  },

  'atm-sentinel': {
    tagline:
      'A Malawi-focused ATM transaction monitoring prototype using unsupervised anomaly detection.',
    projectType: 'AI/ML research prototype',
    roleLabel: 'Independent developer',
    overview: [
      'ATM Sentinel is an academic prototype that combines a React monitoring dashboard with a Python machine-learning pipeline for synthetic Malawi ATM transactions. The dashboard explores transactions, reviews model-flagged anomalies, and visualizes transaction patterns.',
      'The current dataset contains 50,000 synthetic transaction records across 100 generated ATM identifiers, with 2,500 injected demonstration labels. Isolation Forest results are precomputed into a static CSV that the frontend reads. The project explicitly avoids claiming fraud-detection accuracy or a connection to a live bank.',
    ],
    problem: [
      'ATM monitoring teams need to review unusual transaction patterns without treating every outlier as confirmed fraud. A useful prototype must separate model-flagged anomalies, rule-based thresholds, and demonstration ground-truth labels.',
      'There is no public live bank feed or validated labelled Malawian banking dataset available for this academic project, so the system needed a transparent synthetic-data and precomputed-model workflow.',
    ],
    objectives: [
      'Generate a reproducible synthetic Malawi ATM transaction dataset.',
      'Apply unsupervised anomaly detection to transaction behaviour.',
      'Keep model predictions separate from injected demonstration labels.',
      'Provide dashboard, explorer, anomaly, analytics, network, and report views.',
      'Include a separate large-withdrawal threshold rule.',
      'Document model inputs, limitations, and the absence of fraud-accuracy claims.',
      'Run provenance and data-consistency checks on the generated results.',
    ],
    role: {
      summary:
        'Independent developer for this academic research prototype. The repository contains the React frontend, Python data-generation and model pipeline, synthetic dataset, and documentation.',
      contributions: [
        'Built the React/Vite dashboard, application shell, and route structure.',
        'Implemented transaction, anomaly, analytics, ATM network, model-information, report, and settings views.',
        'Created the synthetic Malawi transaction generator with a fixed random seed and validation report.',
        'Built the preprocessing and Isolation Forest pipeline that exports precomputed anomaly results.',
        'Kept model predictions, the withdrawal threshold rule, and injected ground-truth labels visibly separate.',
        'Added provenance/data-consistency tests and documented the dataset and model limitations.',
      ],
    },
    technologies: [
      'React 19',
      'Vite 8',
      'Tailwind CSS 4',
      'React Router 7',
      'Recharts 3',
      'Leaflet',
      'Supabase Auth',
      'Python',
      'pandas',
      'NumPy',
      'scikit-learn',
      'Isolation Forest',
      'Node test runner',
      'Oxlint',
    ],
    technologyNote:
      'The browser displays precomputed results; it does not train or evaluate a model. The Python pipeline uses transaction amount, balance, time features, weekend status, transaction type, and status as model inputs.',
    architecture: {
      summary:
        'An offline ML pipeline feeds a static React dashboard. The dataset is synthetic, the model results are precomputed, and Supabase provides optional authentication and profile-backed route access.',
      layers: [
        {
          title: 'Synthetic data',
          detail:
            'A deterministic Python generator creates 50,000 transaction-level records across 100 synthetic ATM IDs, including simulated Malawi locations and injected demonstration labels.',
        },
        {
          title: 'ML pipeline',
          detail:
            'Python preprocessing engineers amount, balance, cyclic time, weekend, transaction-type, and status features. Isolation Forest produces anomaly predictions and decision scores, exported to a static CSV.',
        },
        {
          title: 'React frontend',
          detail:
            'React Router pages load the static results through an adapter and service layer. Recharts and Leaflet render analytics and simulated ATM locations; no model training happens in the browser.',
        },
        {
          title: 'Authentication',
          detail:
            'Supabase Auth and profile-backed route access are implemented. Live connectivity and row-level security are environment-dependent and were not verified in this review.',
        },
      ],
      workflow: [
        {
          title: 'Generate data',
          description:
            'The deterministic generator creates synthetic transactions with simulated ATM IDs, towns, timestamps, amounts, balances, and demonstration labels.',
        },
        {
          title: 'Engineer features',
          description:
            'The model excludes identifiers and labels, using log-transformed amount and balance, cyclic hour and weekday, weekend status, and one-hot transaction type and status.',
        },
        {
          title: 'Run Isolation Forest',
          description:
            'The unsupervised model flags observations that differ from overall patterns and exports a decision score. The score is not a fraud probability.',
        },
        {
          title: 'Export results',
          description:
            'Predictions, scores, and risk tiers are written to a static CSV consumed by the frontend adapter.',
        },
        {
          title: 'Review in the dashboard',
          description:
            'Users explore transactions, model-flagged anomalies, analytics, simulated ATM locations, reports, and model information. A separate MWK 100,000 withdrawal rule is calculated independently.',
        },
      ],
    },
    features: [
      {
        title: 'Dashboard',
        detail:
          'KPI cards, transaction activity, anomaly distribution, anomaly trend, risk breakdown, and recent alerts.',
        status: 'Implemented',
      },
      {
        title: 'Transaction explorer',
        detail:
          'Search, filters, sorting, pagination, a responsive table, and a transaction detail drawer.',
        status: 'Implemented',
      },
      {
        title: 'Anomaly review',
        detail:
          'Model-flagged transactions, risk distribution, filters, and an investigation view with score and context.',
        status: 'Implemented',
      },
      {
        title: 'Analytics',
        detail:
          'Volume and anomaly-rate trends, amount and score distributions, location breakdowns, and normal-versus-flagged comparisons.',
        status: 'Implemented',
      },
      {
        title: 'ATM network map',
        detail:
          'A Leaflet/OpenStreetMap view of simulated Malawi town locations with risk summaries and an offline/error fallback.',
        status: 'Implemented',
      },
      {
        title: 'Model information',
        detail:
          'Precomputed Isolation Forest results, input-feature descriptions, and research caveats.',
        status: 'Implemented',
      },
      {
        title: 'CSV reports',
        detail:
          'Browser-generated reports retain separate model and injected ground-truth fields with an anomaly-not-fraud caveat. PDF export is not implemented.',
        status: 'Implemented',
      },
      {
        title: 'Authentication and route access',
        detail:
          'Supabase Auth and profile-backed route gates are implemented; runtime connectivity and production RLS were not verified here.',
        status: 'Partial',
      },
      {
        title: 'Live bank/ATM feed',
        detail:
          'No live bank, ATM, or national network integration exists.',
        status: 'Planned',
      },
    ],
    screenshots: [
      {
        label: 'ATM Sentinel application preview',
        image: 'images/atm-sentinel.png',
        caption:
          'Application preview from the portfolio catalogue. The project uses synthetic transactions and simulated ATM locations.',
      },
    ],
    challenges: [
      {
        title: 'No labelled fraud dataset',
        detail:
          'The project uses unsupervised anomaly detection rather than supervised fraud classification. It does not publish accuracy, precision, recall, F1, or false-positive claims without a validated labelled banking dataset.',
      },
      {
        title: 'Keeping model and rule outputs separate',
        detail:
          'Isolation Forest flags and the MWK 100,000 withdrawal threshold are independent mechanisms. A transaction can trigger one without the other, and neither establishes fraud.',
      },
      {
        title: 'Avoiding browser-side training',
        detail:
          'The Python pipeline precomputes predictions and exports a static CSV, keeping the frontend lightweight and deterministic while making the model step reproducible.',
      },
      {
        title: 'Simulated locations and map availability',
        detail:
          'ATM coordinates are simulated, and OpenStreetMap tiles require internet access. The interface includes attribution and an offline/error fallback with city coordinates.',
      },
    ],
    testing: {
      summary:
        'The dataset has a recorded validation report, and the frontend includes a focused provenance/data-consistency test file. Model effectiveness on real banking data is not claimed.',
      results: [
        {
          label: 'Dataset validation',
          result:
            '10 checks passed for 50,000 records: exact count, 100 unique ATM IDs, 2,500 demonstration labels, unique transaction IDs, required values, valid amounts, timestamps, currency/labels, no Turkish labels, and deterministic seed output.',
        },
        {
          label: 'Provenance/data consistency',
          result:
            'A focused Node.js test file covers provenance and data consistency in the frontend. It is not a model-accuracy test.',
        },
        {
          label: 'Model metrics',
          result:
            'No accuracy, precision, recall, F1, or false-positive rate is published. The project explicitly avoids those claims.',
        },
        {
          label: 'Live Supabase',
          result:
            'Runtime connectivity and production RLS were not verified as part of this review.',
        },
      ],
      note:
        'The validation report checks synthetic-data integrity and reproducibility. It does not establish that the model detects real fraud.',
    },
    limitations: [
      'No live bank or ATM transaction feed is connected.',
      'The transaction data and ATM locations are synthetic.',
      'Model performance on real banking transactions has not been established.',
      'Anomaly scores are not fraud probabilities.',
      'The static results CSV is a public asset; frontend route protection does not make it private.',
      'CSV export is supported, but PDF report export is not implemented.',
    ],
    future: [
      'Validate the approach on an appropriately governed, labelled dataset.',
      'Calibrate risk tiers and add explainability for flagged transactions.',
      'Define a governed live-feed integration with privacy and security controls.',
      'Complete production Supabase authentication and row-level-security verification.',
      'Add PDF reporting if required by the review workflow.',
    ],
  },

  'medical-assistant': {
    tagline:
      'A browser-only, rule-based health-information assistant with an emergency safety gate.',
    projectType: 'Static web application',
    roleLabel: 'Independent developer',
    overview: [
      'The Intelligent Medical Information Assistant is a static, browser-only coursework project. A user selects symptoms or warning signs and a duration, and a transparent set of predefined JavaScript rules returns general next-step guidance with an explanation of the matching rule.',
      'A separate three-page portfolio presents the project, features, technical details, and safety boundaries. The assistant runs entirely in the browser from static files: there is no backend, framework, build step, account, or stored personal health information.',
    ],
    problem: [
      'Health information is difficult to navigate, and an educational tool must not delay urgent care or imply that it can diagnose a condition. Users need a clear next step while understanding the limits of the guidance.',
      'A rule-based approach can make the decision logic transparent: the interface can show which rule matched and why, while keeping emergency warning signs ahead of all routine guidance.',
    ],
    objectives: [
      'Provide a simple symptom and warning-sign selection workflow.',
      'Place emergency warning signs before every other rule.',
      'Return general next-step guidance with an explanation.',
      'Use a transparent, maintainable knowledge base and rule engine.',
      'Avoid collecting, storing, or transmitting personal health information.',
      'Document safety boundaries and technical details in a project portfolio.',
      'Run entirely as static HTML, CSS, and JavaScript.',
    ],
    role: {
      summary:
        'Independent developer for this academic project. The repository contains the working assistant, knowledge base, rule engine, interface scripts, and a three-page project portfolio.',
      contributions: [
        'Built the static assistant interface and the surrounding project presentation pages.',
        'Implemented the knowledge base and priority-ordered rule engine in vanilla JavaScript.',
        'Added an emergency safety gate that is evaluated before all other rules.',
        'Displayed the matched rule and guidance so the recommendation is explainable.',
        'Created the safety disclaimer and documented that selections are not stored or transmitted.',
        'Generated the rule table on the About page from the same knowledge base used by the assistant.',
      ],
    },
    technologies: [
      'HTML5',
      'CSS3',
      'Vanilla JavaScript (ES2020)',
      'Rule-based expert system',
      'Static GitHub Pages hosting',
    ],
    technologyNote:
      'There are no frameworks, build tools, external JavaScript libraries, backend services, or databases. Google Fonts is an optional enhancement, with system fonts as fallback.',
    architecture: {
      summary:
        'A static multi-page site with a separate working assistant. The assistant reads a local knowledge base, passes selections through an ordered rule engine, and renders guidance in the browser.',
      layers: [
        {
          title: 'Presentation layer',
          detail:
            'HTML pages and CSS provide the project portfolio and the assistant interface. The assistant is linked from the portfolio and can also be opened directly.',
        },
        {
          title: 'Interaction layer',
          detail:
            'app.js and ui.js manage symptom and warning-sign selection, duration input, validation, result rendering, and the rule explanation.',
        },
        {
          title: 'Rule engine',
          detail:
            'rule-engine.js checks the emergency rule first, then evaluates matching rules in ascending priority order and returns the first match, or a general fallback.',
        },
        {
          title: 'Knowledge base',
          detail:
            'knowledge-base.js contains the rule definitions, priorities, urgency labels, guidance, and explanations. The About page derives its rule table from the same source.',
        },
      ],
      workflow: [
        {
          title: 'Select inputs',
          description:
            'The user chooses symptoms or emergency warning signs and a duration.',
        },
        {
          title: 'Check emergency gate',
          description:
            'Any selected emergency warning sign immediately returns an emergency-care recommendation before routine rules are considered.',
        },
        {
          title: 'Match a rule',
          description:
            'Remaining rules are evaluated in ascending priority order; the first matching rule is returned.',
        },
        {
          title: 'Explain the result',
          description:
            'The interface shows the urgency, general action, and the rule that produced the guidance.',
        },
        {
          title: 'Reinforce safety',
          description:
            'A persistent disclaimer states that the tool does not diagnose, prescribe, or replace a qualified health worker.',
        },
      ],
    },
    features: [
      {
        title: 'Symptom and duration input',
        detail:
          'Users select symptoms or warning signs and a duration before requesting guidance.',
        status: 'Implemented',
      },
      {
        title: 'Emergency safety gate',
        detail:
          'The emergency rule is checked before every other rule and returns an urgent-care recommendation.',
        status: 'Implemented',
      },
      {
        title: 'Priority-ordered rules',
        detail:
          'Fever, cough, diarrhoea/vomiting, headache, rash/fatigue, and fallback guidance are evaluated in a documented order.',
        status: 'Implemented',
      },
      {
        title: 'Transparent explanations',
        detail:
          'The result identifies the matched rule and explains why the guidance was produced.',
        status: 'Implemented',
      },
      {
        title: 'No personal data storage',
        detail:
          'The assistant runs entirely in the browser; selections are not stored or transmitted.',
        status: 'Implemented',
      },
      {
        title: 'Project portfolio',
        detail:
          'Three pages present the project, features, technical details, safety boundaries, and a rule table generated from the knowledge base.',
        status: 'Implemented',
      },
    ],
    screenshots: [
      {
        label: 'Project landing page',
        image: 'images/medical-assistant-home.png',
        caption:
          'The project presentation page that introduces the assistant, its purpose and its safety boundaries.',
      },
      {
        label: 'Health guide form',
        image: 'images/medical-assistant-health-guide.png',
        caption:
          'The assistant interface where a user selects warning signs, symptoms and a duration before requesting guidance.',
      },
      {
        label: 'Emergency safety-gate result',
        image: 'images/medical-assistant-emergency-guidance.png',
        caption:
          'A warning sign such as chest pain is evaluated first, returning an emergency-care message before any routine guidance.',
      },
    ],
    screenshotsNote:
      'Screenshots were captured from the live GitHub Pages deployment of the assistant and its project presentation page.',
    challenges: [
      {
        title: 'Designing a safe safety gate',
        detail:
          'Emergency warning signs must override routine guidance. The engine checks the emergency rule first so a serious symptom is never downgraded by a lower-priority match.',
      },
      {
        title: 'Making rule-based guidance understandable',
        detail:
          'Instead of returning an unexplained answer, the interface shows the matched rule and explanation, and the About page generates its rule table from the same knowledge base.',
      },
      {
        title: 'Avoiding health-data collection',
        detail:
          'All processing happens in the browser with no backend or storage. The disclaimer states that selections are not stored or sent.',
      },
      {
        title: 'Publishing a static project without a build step',
        detail:
          'The portfolio and assistant are plain static files that can run from file:// or GitHub Pages, keeping deployment and maintenance simple for coursework.',
      },
    ],
    testing: {
      summary:
        'The project has no automated test suite; it is a static coursework prototype. Verification is limited to the documented manual browser workflow and the live GitHub Pages deployment.',
      results: [
        {
          label: 'Automated tests',
          result:
            'No automated test suite is present in the static repository.',
        },
        {
          label: 'Live demonstration',
          result:
            'The live assistant returned HTTP 200 during this review on 30 November 2026.',
        },
        {
          label: 'Safety behaviour',
          result:
            'The emergency rule is documented and implemented as the first check. Selections are not stored or transmitted.',
        },
        {
          label: 'Clinical validation',
          result:
            'No clinical validation or diagnostic accuracy claim is made.',
        },
      ],
      note:
        'Passing a live-page check confirms availability, not medical correctness. The rule set is simplified coursework guidance and requires professional review before any broader use.',
    },
    limitations: [
      'The rules are simplified and do not cover every condition or combination of symptoms.',
      'The tool does not diagnose, prescribe, or replace a qualified health worker.',
      'There is no clinical validation or automated test suite.',
      'No personalization, account, history, or persistence is provided.',
      'Malawi resource availability may vary and should be confirmed with official sources.',
    ],
    future: [
      'Obtain clinician review of the knowledge base and urgency language.',
      'Expand rule coverage and add structured validation cases.',
      'Improve accessibility and test with a wider range of users and devices.',
      'Keep the tool explicitly non-diagnostic and retain the emergency-care warning.',
    ],
  },

  'wireless-security': {
    tagline:
      'An authorized configuration assessment of a personally owned TNM 4G MiFi wireless router.',
    projectType: 'Security assessment',
    roleLabel: 'Independent assessor',
    overview: [
      'This academic security assessment reviewed the configuration of a personally owned TNM 4G MiFi router (firmware M30S_1.26) at 192.168.1.1. The work focused on wireless encryption, authentication, access control, firewall settings, and administrative security.',
      'The assessment used manual inspection through the router administration panel. It was not a penetration test: no exploitation, denial-of-service, or unauthorized access was performed, and sensitive identifiers were redacted from the evidence.',
    ],
    problem: [
      'A router can use strong wireless encryption and still have weak access-control or administrative settings. Default or weak administrator credentials, disabled MAC filtering, and permissive firewall rules can increase the impact of a compromised Wi-Fi password.',
      'The assessment needed to evaluate those configuration choices on an authorized device without exposing personal identifiers or conducting unsafe attacks.',
    ],
    objectives: [
      'Examine the wireless encryption standard and authentication mode.',
      'Assess access control through MAC filtering.',
      'Review firewall and URL/port filtering settings.',
      'Review administrative password and management settings.',
      'Capture redacted evidence for each finding.',
      'Classify findings by risk and provide practical remediation guidance.',
    ],
    role: {
      summary:
        'Independent assessor for this academic security assessment. The work covered scoping, authorized inspection, evidence capture and redaction, risk analysis, and the written report and presentation.',
      contributions: [
        'Defined the assessment scope and authorization boundary for a personally owned device.',
        'Inspected the router administration interface for encryption, access control, firewall, WPS, and administrative settings.',
        'Captured evidence screenshots and redacted IMEI numbers, MAC addresses, and personal data.',
        'Classified findings by risk and documented the reasoning for each rating.',
        'Produced the assessment report and presentation with remediation recommendations.',
      ],
    },
    technologies: [
      'Wireless networking',
      'WPA2-PSK (AES)',
      'Router administration panel',
      'MAC filtering',
      'NAT and firewall configuration',
      'WPS',
      'Web browser',
    ],
    technologyNote:
      'The assessment used the router web interface and manual configuration review. No packet-capture or exploitation tool is claimed in the report or presentation.',
    architecture: {
      summary:
        'This is an assessment workflow rather than a software system. It moves from authorization and scope, through manual configuration review, to evidence, risk analysis, and remediation guidance.',
      layers: [
        {
          title: 'Scope and authorization',
          detail:
            'Target: a personally owned TNM 4G MiFi router at 192.168.1.1, firmware M30S_1.26. No external attacks, DoS, or unauthorized access were permitted.',
        },
        {
          title: 'Configuration review',
          detail:
            'The administration interface was inspected for SSID/security mode, MAC filtering, MAC/IP/port filtering, URL filtering, WPS, NAT, and administrative password settings.',
        },
        {
          title: 'Evidence handling',
          detail:
            'Screenshots were captured for the relevant settings. IMEI numbers, MAC addresses, and personal phonebook data were redacted before inclusion in the report.',
        },
        {
          title: 'Analysis and recommendations',
          detail:
            'Findings were rated by risk, explained in context, and paired with remediation steps: change the admin password, enable MAC filtering, disable WPS, and update firmware.',
        },
      ],
      workflow: [
        {
          title: 'Authorize and scope',
          description:
            'Confirm ownership and define the boundaries: local device only, no attack traffic, no service disruption.',
        },
        {
          title: 'Inspect settings',
          description:
            'Log in to the router administration interface and review wireless security, access control, firewall, WPS, and administrative options.',
        },
        {
          title: 'Capture and redact evidence',
          description:
            'Record the relevant screens and remove sensitive identifiers before reporting.',
        },
        {
          title: 'Analyze risk',
          description:
            'Evaluate each setting in context, including the limits of MAC filtering and the risk of default administrative credentials.',
        },
        {
          title: 'Recommend remediation',
          description:
            'Provide practical changes and explain how they reduce exposure.',
        },
      ],
    },
    features: [
      {
        title: 'Encryption review',
        detail:
          'Confirmed WPA2-PSK (AES) was enabled. The report rates this finding as low risk/secure.',
        status: 'Implemented',
      },
      {
        title: 'Access-control review',
        detail:
          'Found MAC filtering disabled, rated medium risk because any device with the Wi-Fi password can connect.',
        status: 'Implemented',
      },
      {
        title: 'Firewall review',
        detail:
          'Found MAC/IP/port filtering and URL filtering disabled. NAT remains the default protection; the report rates the filtering gap as low risk for basic home use.',
        status: 'Implemented',
      },
      {
        title: 'Administrative-security review',
        detail:
          'Identified administrative password risk if default or weak credentials remain in use, rated high risk in that condition.',
        status: 'Implemented',
      },
      {
        title: 'Redacted evidence pack',
        detail:
          'Captured SSID, MAC filter, port filtering, and system settings screens with sensitive identifiers removed.',
        status: 'Implemented',
      },
      {
        title: 'Remediation guidance',
        detail:
          'Recommended changing the admin password, enabling MAC filtering, disabling WPS, and updating firmware.',
        status: 'Implemented',
      },
      {
        title: 'Post-remediation verification',
        detail:
          'The report recommends the changes, but no verified re-assessment after applying them is recorded.',
        status: 'Planned',
      },
    ],
    screenshots: [
      {
        label: 'SSID and encryption settings',
        image: 'images/wireless-ssid-settings.png',
        caption:
          'SSID settings showing WPA2-PSK (AES) encryption. Sensitive identifiers redacted.',
      },
      {
        label: 'MAC filter access control',
        image: 'images/wireless-mac-filter.png',
        caption:
          'MAC filter screen showing the access-control setting was disabled.',
      },
      {
        label: 'MAC/IP/port filtering',
        image: 'images/wireless-port-filtering.png',
        caption:
          'Router filtering screen reviewed as part of the firewall configuration assessment.',
      },
      {
        label: 'Administrative settings',
        image: 'images/wireless-admin-settings.png',
        caption:
          'System settings screen used to review the administrative password and management interface.',
      },
      {
        label: 'URL filtering',
        image: 'images/wireless-url-filtering.png',
        caption:
          'URL filtering screen reviewed as part of the firewall configuration assessment.',
      },
      {
        label: 'WPS settings',
        image: 'images/wireless-wps-settings.png',
        caption:
          'WPS configuration screen reviewed during the assessment.',
      },
    ],
    challenges: [
      {
        title: 'Staying inside an ethical assessment boundary',
        detail:
          'The assessment was limited to a personally owned router and manual configuration review. No exploitation, DoS, packet capture, or unauthorized access attempt was performed.',
      },
      {
        title: 'Redacting sensitive evidence',
        detail:
          'Router screens can expose IMEI numbers, MAC addresses, and personal data. Those values were hidden before the screenshots were included in the report.',
      },
      {
        title: 'Interpreting "secure" settings in context',
        detail:
          'WPA2-PSK (AES) is a strong baseline, but a shared Wi-Fi password still allows any device to connect when MAC filtering is disabled. The report separates encryption strength from access-control strength.',
      },
      {
        title: 'Avoiding overstatement',
        detail:
          'The administrative-password finding is conditional: it is high risk if default or weak credentials are still active. The report does not claim that a compromise occurred.',
      },
    ],
    testing: {
      summary:
        'The assessment is a manual configuration review of one authorized device. The findings and evidence are documented in the report and presentation.',
      results: [
        {
          label: 'Assessment scope',
          result:
            'One personally owned TNM 4G MiFi router, firmware M30S_1.26, administration interface at 192.168.1.1.',
        },
        {
          label: 'Findings',
          result:
            'WPA2-PSK (AES) enabled (low risk/secure); MAC filtering disabled (medium); MAC/IP/port and URL filtering disabled (low, with NAT); administrative password risk if default/weak (high).',
        },
        {
          label: 'Not performed',
          result:
            'No exploitation, denial-of-service, packet capture, or unauthorized access attempts.',
        },
        {
          label: 'Post-remediation check',
          result:
            'No verified re-assessment after applying the recommendations is recorded.',
        },
      ],
      note:
        'These are configuration findings, not proof that the network was compromised. Risk ratings are contextual to the assessed home/small-office setup.',
    },
    limitations: [
      'The assessment covers one router model and firmware version.',
      'The review was manual and configuration-based, not an active penetration test.',
      'No packet capture or wireless attack simulation was performed.',
      'MAC filtering can be bypassed through MAC spoofing and is an additional control, not a complete solution.',
      'The administrative-password finding is conditional because the report does not establish that default credentials were active.',
    ],
    future: [
      'Apply the recommended administrative and access-control changes.',
      'Re-assess the router after remediation and record the new configuration state.',
      'Repeat the assessment on additional authorized devices or firmware versions.',
      'Add authorized packet-level testing if the scope and ethics approval allow it.',
    ],
  },
};

export function getCaseStudy(projectId) {
  return caseStudies[projectId] || null;
}

export function getCaseStudyScreenshots(project, caseStudy) {
  if (caseStudy && Array.isArray(caseStudy.screenshots)) {
    return caseStudy.screenshots;
  }

  return Array.isArray(project.screenshots) ? project.screenshots : [];
}
