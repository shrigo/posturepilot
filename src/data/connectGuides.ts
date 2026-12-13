export interface ConnectStep {
  title: string;
  body: string;
}

export interface ConnectGuide {
  slug: string;
  name: string;
  category: string;
  color: string;
  summary: string;
  fileNote: string;
  steps: ConnectStep[];
  initials: string;
  logoUrl: string;
  logoSize: number;
  methods: Array<'Upload' | 'API' | 'Webhook'>;
}

const afterUpload: ConnectStep[] = [
  {
    title: 'Read the upload result',
    body: 'Upload Scans shows the finding total and the split by severity. Critical and High rows open SOAR tickets in Incident Response.',
  },
  {
    title: 'Review the score inputs',
    body: 'Open Findings to see each imported row: title, CVE, host, severity, and CVSS. Command Center and the module dashboards stay on the shared demo scores until you are looking at Findings or the executive PDF.',
  },
  {
    title: 'Download the report',
    body: 'The executive PDF is built from findings stored for the demo organization: open count, critical, high, average CVSS, and SLA. The Export PDF button in the dashboard top bar is the board summary and uses the shared program scores.',
  },
];

export const connectGuides: ConnectGuide[] = [
  {
    slug: 'qualys',
    name: 'Qualys VMDR',
    category: 'Scanner',
    color: '#dc2626',
    initials: 'Q',
    logoUrl: 'https://ik.imagekit.io/qualys/image/logo/qualys.svg',
    logoSize: 72,
    methods: ['Upload', 'API'],
    summary: 'Export a Qualys scan, upload it, and PosturePilot turns the hosts and QIDs into findings, a severity split, and an executive PDF.',
    fileNote: 'XML in SCAN_RESULTS, ASSET_DATA_REPORT, or the VM detection host list. A CSV with Severity, Title, IP, CVE, CVSS, and QID also works. Pull now on Upload Scans is an in-app sample. It does not sign in to Qualys. The file is what writes the findings.',
    steps: [
      {
        title: 'Export the scan from Qualys',
        body: 'In Qualys VMDR, open Vulnerability Management and download the scan or the VM detection report as XML. PosturePilot reads SCAN_RESULTS, ASSET_DATA_REPORT, and HOST_LIST detection output. From Reports you can also download CSV.',
      },
      {
        title: 'Upload the file',
        body: 'Open Upload Scans and drop the file. A name that contains “qualys”, or XML that contains those report tags, is read as Qualys. Each host keeps its QID, CVE, CVSS, port, diagnosis, and solution.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'rapid7',
    name: 'Rapid7',
    category: 'Scanner',
    color: '#E6242A',
    initials: 'R7',
    logoUrl: '/logos/rapid7.png',
    logoSize: 72,
    methods: ['Upload', 'API'],
    summary: 'Export an InsightVM vulnerability report as CSV and upload it. The findings feed the same severity counts and executive PDF as a Qualys file.',
    fileNote: 'CSV with Severity or Risk, Title or Vulnerability, IP or Host, and CVE or CVSS when the template includes them.',
    steps: [
      {
        title: 'Export from InsightVM',
        body: 'In Rapid7 InsightVM, open Reports and run a vulnerability or asset report. Download it as CSV. Include severity, vulnerability name, asset address, and CVE if the template has that column.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. CSV is read with the shared findings parser. Headers it recognizes include Severity, Title, IP, Host, CVE, CVSS, Description, and Solution.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'aws',
    name: 'AWS Security Hub',
    category: 'Cloud',
    color: '#FF9900',
    initials: 'AWS',
    logoUrl: '/logos/aws.svg',
    logoSize: 64,
    methods: ['Webhook', 'API'],
    summary: 'Export Security Hub findings to CSV and upload them. There is no AWS account form yet. The file is what becomes findings and the executive PDF.',
    fileNote: 'CSV with Severity and Title. Host, IP, CVE, and CVSS are used when those columns exist.',
    steps: [
      {
        title: 'Export findings from Security Hub',
        body: 'In AWS Security Hub, open Findings for the account and Region you want in the report. Export the list to CSV. Keep severity and title. Add resource id, IP, or CVE columns if the export has them.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. The Cloud Security dashboard remains the demo view. Imported rows show on Findings.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'azure',
    name: 'Microsoft Azure',
    category: 'Cloud',
    color: '#0089D6',
    initials: 'Az',
    logoUrl: '/logos/azure.png',
    logoSize: 72,
    methods: ['Webhook', 'API'],
    summary: 'Export Defender for Cloud recommendations or the vulnerability assessment as CSV, then upload it to build findings and the executive PDF.',
    fileNote: 'CSV with Severity and Title. Resource name can sit in the Host column.',
    steps: [
      {
        title: 'Export from Defender for Cloud',
        body: 'In the Azure portal, open Microsoft Defender for Cloud. Go to Recommendations, or to the vulnerability assessment for the subscription. Download CSV and keep severity plus the recommendation or CVE title.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. There is no Azure tenant login in PosturePilot. The uploaded rows are the findings that the executive PDF counts.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'wiz',
    name: 'Wiz',
    category: 'Cloud',
    color: '#2F6FED',
    initials: 'Wiz',
    logoUrl: '/logos/wiz.png',
    logoSize: 72,
    methods: ['Upload', 'API'],
    summary: 'Export Wiz issues to CSV and upload them. The issue list becomes findings. The executive PDF counts those stored rows.',
    fileNote: 'CSV with Severity and the issue name in Title. Put the resource in Host when you can.',
    steps: [
      {
        title: 'Export issues from Wiz',
        body: 'In Wiz, open Issues, filter to the project you want scored, and export CSV. Keep severity, issue name, and resource. Include CVE or CVSS if the export has them.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the .csv file on Upload Scans. There is no Wiz service-account form yet. The file is the onboard path.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'splunk',
    name: 'Splunk',
    category: 'SIEM/SOAR',
    color: '#000000',
    initials: 'Sp',
    logoUrl: '/logos/splunk.svg',
    logoSize: 84,
    methods: ['Webhook', 'API'],
    summary: 'Export a vulnerability or notable-event search as CSV and upload it. A Splunk token is not collected in the product yet.',
    fileNote: 'CSV with Severity, Title, and Host or IP.',
    steps: [
      {
        title: 'Export the search',
        body: 'In Splunk, run the vulnerability or notable-event search you already trust. Export the results as CSV. Include severity, a title, and a host or IP.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. The Webhook label on the Configure tile is the intended live connection. Today the score and the executive PDF come from the uploaded file.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'tenable',
    name: 'Tenable.io',
    category: 'Scanner',
    color: '#1e2a38',
    initials: 'Te',
    logoUrl: '/logos/tenable.png',
    logoSize: 72,
    methods: ['Upload', 'API'],
    summary: 'Export a Tenable vulnerability CSV and upload it. Pull now is an in-app sample and does not call Tenable.',
    fileNote: 'CSV with Plugin Name or Title, Severity, Host or IP, CVE, and CVSS.',
    steps: [
      {
        title: 'Export from Tenable',
        body: 'In Tenable.io, open the vulnerability workbench or a scan result and export CSV. Keep plugin name, severity, asset, CVE, and CVSS.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. Pull now on that page records a sample pull on a 6-hour clock. It does not use a Tenable API key. The CSV is what creates findings.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'nessus',
    name: 'Nessus Pro',
    category: 'Scanner',
    color: '#3eae2e',
    initials: 'Ne',
    logoUrl: '/logos/nessus.png',
    logoSize: 72,
    methods: ['Upload'],
    summary: 'Download the Nessus .nessus file and upload it. PosturePilot reads the Nessus XML directly.',
    fileNote: 'A .nessus export, or XML that contains NessusClientData_v2.',
    steps: [
      {
        title: 'Export the scan',
        body: 'In Nessus, open the completed scan and download the Nessus report. Use the .nessus file.',
      },
      {
        title: 'Upload the file',
        body: 'Drop it on Upload Scans. The Nessus parser reads plugin, host, port, CVE, CVSS, and severity from that XML.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'openvas',
    name: 'OpenVAS',
    category: 'Scanner',
    color: '#2d2d2d',
    initials: 'OV',
    logoUrl: '/logos/openvas.png',
    logoSize: 64,
    methods: ['Upload', 'API'],
    summary: 'Export a Greenbone or OpenVAS report as CSV and upload it. Raw XML is not the format the findings parser scores.',
    fileNote: 'CSV with Severity, Title or Name, Host or IP, CVE, and CVSS.',
    steps: [
      {
        title: 'Export CSV from Greenbone',
        body: 'In Greenbone or OpenVAS, open the report and download CSV rather than the XML report. Include severity, name, host, and CVE.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the .csv file on Upload Scans. The shared CSV parser maps those columns into findings.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'snyk',
    name: 'Snyk',
    category: 'AppSec',
    color: '#4C5BA5',
    initials: 'Sn',
    logoUrl: '/logos/snyk.svg',
    logoSize: 78,
    methods: ['API'],
    summary: 'Export Snyk project JSON and upload it. The vulnerabilities array is what becomes AppSec findings and the executive PDF.',
    fileNote: 'JSON that includes a vulnerabilities array, or a SARIF file from the Snyk CLI.',
    steps: [
      {
        title: 'Export the project',
        body: 'In Snyk, open the project and export the issues, or run the CLI so it writes a JSON or SARIF report. The JSON needs a vulnerabilities list.',
      },
      {
        title: 'Upload the JSON or SARIF',
        body: 'Drop the file on Upload Scans. JSON with vulnerabilities is read as Snyk. SARIF is read with the SARIF parser. There is no Snyk token form yet.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'crowdstrike',
    name: 'CrowdStrike',
    category: 'EDR',
    color: '#E00400',
    initials: 'CS',
    logoUrl: '/logos/crowdstrike.png',
    logoSize: 72,
    methods: ['Webhook', 'API'],
    summary: 'Export detections as CSV and upload them. There is no Falcon API credential form yet.',
    fileNote: 'CSV with Severity and Title. Put the hostname in Host.',
    steps: [
      {
        title: 'Export detections',
        body: 'In Falcon, open Detections or Vulnerabilities and export CSV. Keep severity, the detection name, and the hostname.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. The Webhook label is the live connection this tile is meant for. The uploaded file is what the executive PDF counts today.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'sentinelone',
    name: 'SentinelOne',
    category: 'EDR',
    color: '#6B2BD6',
    initials: 'S1',
    logoUrl: '/logos/sentinelone.svg',
    logoSize: 72,
    methods: ['Webhook', 'API'],
    summary: 'Export threats as CSV and upload them so they land in Findings and the executive PDF.',
    fileNote: 'CSV with Severity, Title, and Host.',
    steps: [
      {
        title: 'Export threats',
        body: 'In the SentinelOne console, open Threats and export CSV. Keep severity, threat name, and endpoint name.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. There is no SentinelOne API token form in the product yet.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'defender',
    name: 'Microsoft Defender',
    category: 'EDR',
    color: '#0078D4',
    initials: 'MSD',
    logoUrl: '/logos/msdefender.png',
    logoSize: 84,
    methods: ['Webhook', 'API'],
    summary: 'Export Defender vulnerabilities or alerts as CSV and upload them.',
    fileNote: 'CSV with Severity and Title. Device name can sit in Host.',
    steps: [
      {
        title: 'Export from Defender',
        body: 'In the Microsoft Defender portal, open Vulnerabilities or the alerts queue and export CSV. Keep severity, the CVE or alert title, and the device name.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. There is no Defender app registration in PosturePilot. The file is the onboard path.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'servicenow',
    name: 'ServiceNow',
    category: 'SOAR',
    color: '#62D84E',
    initials: 'SN',
    logoUrl: '/logos/servicenow.png',
    logoSize: 72,
    methods: ['Webhook', 'API'],
    summary: 'Export vulnerable items or security incidents as CSV and upload them. Tickets created inside PosturePilot still live in Incident Response.',
    fileNote: 'CSV with Severity and a short description in Title.',
    steps: [
      {
        title: 'Export the table',
        body: 'In ServiceNow, open Vulnerable Items or Security Incidents. Export CSV with priority or severity, short description, and the configuration item.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. PosturePilot also opens its own Jira and ServiceNow-style tickets when an upload contains Critical or High findings. There is no ServiceNow OAuth form yet.',
      },
      ...afterUpload,
    ],
  },
  {
    slug: 'okta',
    name: 'Okta',
    category: 'Identity',
    color: '#007DC1',
    initials: 'Ok',
    logoUrl: '/logos/okta.svg',
    logoSize: 72,
    methods: ['Webhook', 'API'],
    summary: 'Identity posture is on the Identity & Access dashboard. To put Okta events into the executive PDF, upload a CSV that already has severity and a title.',
    fileNote: 'CSV with Severity and Title. A raw system-log export is scored only when those columns exist.',
    steps: [
      {
        title: 'Open the identity dashboard',
        body: 'Identity & Access is the screen for this source. It shows the demo zero-trust score. There is no Okta API token form yet.',
      },
      {
        title: 'Export events you want counted',
        body: 'In Okta, export the system log or a report as CSV. Add or keep a Severity column and a Title column, such as the event type, or the file will not become findings.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. Rows with severity and title are stored as findings.',
      },
      ...afterUpload.slice(1),
    ],
  },
  {
    slug: 'prisma',
    name: 'Prisma Cloud',
    category: 'Cloud',
    color: '#00C0E8',
    initials: 'PC',
    logoUrl: '/logos/prisma.png',
    logoSize: 72,
    methods: ['Webhook'],
    summary: 'Export Prisma alerts or policy violations as CSV and upload them.',
    fileNote: 'CSV with Severity and Title. Resource name can sit in Host.',
    steps: [
      {
        title: 'Export alerts',
        body: 'In Prisma Cloud, open Alerts or the compliance report and download CSV. Keep severity, policy name, and resource.',
      },
      {
        title: 'Upload the CSV',
        body: 'Drop the file on Upload Scans. There is no Prisma access-key form yet. The file is what the executive PDF counts.',
      },
      ...afterUpload,
    ],
  },
];

export function getConnectGuide(slug: string): ConnectGuide | undefined {
  return connectGuides.find(guide => guide.slug === slug);
}
