import { php2shellSummary } from '@/data/php2shell';

export type WatchStatus = 'open' | 'watching' | 'clear';

export interface WatchAsset {
  id: string;
  name: string;
  detail: string;
  action: string;
  status: WatchStatus;
}

export interface WatchCve {
  id: string;
  score: string;
  note: string;
}

export interface WatchCampaign {
  id: string;
  name: string;
  icon: string;
  window: string;
  headlineScore: string;
  headlineLabel: string;
  scoreValue: number | null;
  kev: boolean;
  summary: string;
  fixes: string[];
  cves: WatchCve[];
  href?: string;
  assets: Record<string, WatchAsset[]>;
}

type ClientAssets = Record<string, WatchAsset[]>;

function assets(rows: ClientAssets): ClientAssets {
  return rows;
}

export const WATCH_CAMPAIGNS: WatchCampaign[] = [
  {
    id: 'php2shell',
    name: 'PHP2Shell',
    icon: '🐘',
    window: 'Fixed Oct 21 · KEV since Oct 26',
    headlineScore: '9.2',
    headlineLabel: 'CVSS v4.0',
    scoreValue: 9.2,
    kev: true,
    summary:
      'CVE-2026-109618 and CVE-2026-109619 are unauthenticated remote code execution in the PHP runtime. PHP says updating is the only complete fix. The detailed runtime inventory lives on the PHP2Shell board.',
    fixes: [
      'Move web-serving workers to PHP 8.5.12, 8.4.27, 8.3.36, or 8.2.35 and restart them.',
      'PHP 8.1 and earlier have no binary fix. Replace those runtimes.',
      'Confirm the version from a live web request, not only the image tag or the CLI.',
    ],
    cves: [
      { id: 'CVE-2026-109618', score: '9.2', note: 'Partial request cleanup after an out-of-memory interrupt. KEV.' },
      { id: 'CVE-2026-109619', score: '9.2', note: 'Stale request state reused by a later worker. KEV.' },
    ],
    href: '/dashboard/php2shell',
    assets: assets({ WELLS: [], TOYOTA: [], UR: [], CISCO: [], DISNEY: [] }),
  },
  {
    id: 'git',
    name: 'Git',
    icon: '🌿',
    window: 'Patched Nov 10, 2026',
    headlineScore: '8.0',
    headlineLabel: 'CVSS 3.1 · CVE-2026-111760',
    scoreValue: 8.0,
    kev: false,
    summary:
      'The Git project shipped six fixes on November 10. The lead issue lets a recursive clone of an attacker-hosted repository overwrite a submodule gitfile with a symlink and run attacker-controlled hooks. It is not a normal-forge push, and it is not on the CISA KEV list.',
    fixes: [
      'Update to Git 2.56.1, or the patched maintenance release: 2.55.1, 2.54.1, 2.53.1, 2.52.1, 2.51.3, or 2.50.2.',
      'Update applications that bundle Git, including CI images and Git for Windows.',
      'Until then, do not recursively clone repositories you do not trust.',
    ],
    cves: [
      { id: 'CVE-2026-111760', score: '8.0', note: 'Code execution on git clone --recurse-submodules of an attacker-hosted repo.' },
      { id: 'CVE-2026-113408', score: '—', note: 'Path traversal through a server-advertised unborn HEAD.' },
      { id: 'CVE-2026-114466', score: '—', note: 'fast-import could read or write files outside the repo.' },
      { id: 'CVE-2026-114467', score: '—', note: 'Stack corruption when a message carries more than two signatures.' },
      { id: 'CVE-2026-114469', score: '—', note: 'Out-of-bounds read on an oversized binary patch.' },
      { id: 'CVE-2026-105437', score: '—', note: 'Heap corruption during a very large merge.' },
    ],
    assets: assets({
      WELLS: [
        {
          id: 'wf-git-ci',
          name: 'payments-ci runners',
          detail: 'Git 2.51.1, and the pipeline uses recursive submodule clones of vendor repos.',
          action: 'Move these runners to 2.51.3 or 2.56.1 before the next vendor submodule fetch.',
          status: 'open',
        },
        {
          id: 'wf-git-dev',
          name: 'Developer workstations',
          detail: 'A slice of laptops still report Git 2.54.0.',
          action: 'Roll 2.54.1 or 2.56.1 through the endpoint software catalog.',
          status: 'watching',
        },
      ],
      TOYOTA: [
        {
          id: 'ty-git',
          name: 'MES build agents',
          detail: 'Factory build agents are on Git 2.52.0 and clone supplier repos with submodules.',
          action: 'Upgrade the agent image to 2.52.1 or 2.56.1.',
          status: 'open',
        },
      ],
      UR: [
        {
          id: 'ur-git',
          name: 'Rental portal pipeline',
          detail: 'Build images already report Git 2.56.1.',
          action: 'No Git action. Keep the pin on 2.56.1.',
          status: 'clear',
        },
      ],
      CISCO: [
        {
          id: 'cs-git',
          name: 'Build fleet',
          detail: 'CI and developer images report Git 2.56.1.',
          action: 'No Git action.',
          status: 'clear',
        },
      ],
      DISNEY: [
        {
          id: 'wd-git',
          name: 'Content pipeline',
          detail: 'Render agents are on Git 2.53.0 and recurse into vendor submodules.',
          action: 'Upgrade to 2.53.1 or 2.56.1.',
          status: 'open',
        },
      ],
    }),
  },
  {
    id: 'oracle',
    name: 'Oracle',
    icon: '🏛️',
    window: 'Critical Patch Update · Oct 20, 2026',
    headlineScore: '10.0',
    headlineLabel: 'CVSS · six CPU issues',
    scoreValue: 10,
    kev: false,
    summary:
      'Oracle’s October 20 Critical Patch Update covered six issues scored 10.0, plus WebLogic and APEX issues at 9.8. Oracle did not mark this set as exploited. The older WebLogic proxy bug CVE-2026-21962 has been on KEV since August 24 and is a separate check.',
    fixes: [
      'Apply the October 20, 2026 Critical Patch Update on E-Business Suite, Access Manager, SOA Suite, JD Edwards, WebLogic, and APEX.',
      'Treat the six CVSS 10.0 bugs as patch-now even without a KEV flag.',
      'If WebLogic or the HTTP Server proxy plug-in is internet-facing, confirm CVE-2026-21962 is already closed.',
    ],
    cves: [
      { id: 'CVE-2026-101809', score: '10.0', note: 'E-Business Suite Workflow Notification Mailer.' },
      { id: 'CVE-2026-87337', score: '10.0', note: 'Access Manager.' },
      { id: 'CVE-2026-91216', score: '10.0', note: 'SOA Suite. Same score on CVE-2026-91221 and CVE-2026-91231.' },
      { id: 'CVE-2026-91299', score: '10.0', note: 'JD Edwards.' },
      { id: 'CVE-2026-83399', score: '9.8', note: 'WebLogic. CVE-2026-91323 is also 9.8. APEX CVE-2026-101521 is 9.8.' },
    ],
    assets: assets({
      WELLS: [
        {
          id: 'wf-ebs',
          name: 'EBS Workflow Mailer',
          detail: 'wf-ebs-prod is still on the pre-October 20 patch level. CVE-2026-101809.',
          action: 'Apply the October 20 CPU and confirm the mailer process restarted on the new home.',
          status: 'open',
        },
        {
          id: 'wf-wl',
          name: 'Branch portal WebLogic',
          detail: 'The proxy plug-in on the branch portal has the October CPU queued, not installed. CVE-2026-83399.',
          action: 'Finish the WebLogic window and recheck CVE-2026-21962 on the same plug-in.',
          status: 'watching',
        },
      ],
      TOYOTA: [
        {
          id: 'ty-jde',
          name: 'JD Edwards',
          detail: 'The dealer-finance JDE instance has not taken CVE-2026-91299.',
          action: 'Schedule the October 20 CPU for JD Edwards.',
          status: 'watching',
        },
      ],
      UR: [
        {
          id: 'ur-oracle',
          name: 'Oracle estate',
          detail: 'No E-Business Suite, JD Edwards, SOA, or WebLogic in the connected inventory.',
          action: 'No Oracle CPU action for this tenant.',
          status: 'clear',
        },
      ],
      CISCO: [
        {
          id: 'cs-oracle',
          name: 'Oracle estate',
          detail: 'The October 20 CPU is recorded on the remaining WebLogic nodes.',
          action: 'No Oracle action.',
          status: 'clear',
        },
      ],
      DISNEY: [
        {
          id: 'wd-soa',
          name: 'SOA Suite',
          detail: 'The guest-services SOA cluster is missing CVE-2026-91216.',
          action: 'Apply the October 20 CPU to SOA Suite.',
          status: 'watching',
        },
      ],
    }),
  },
  {
    id: 'fortinet',
    name: 'Fortinet',
    icon: '🛡️',
    window: 'KEV Oct 1 · Oct 16 · Dec 10',
    headlineScore: '9.8',
    headlineLabel: 'CVSS · FortiManager and FortiMail',
    scoreValue: 9.8,
    kev: true,
    summary:
      'Three Fortinet issues are on the KEV list in this window. The December 10 bug lets an unauthenticated attacker run code on FortiManager and FortiAnalyzer. FortiMail has been on KEV since October 1. Restrict management access until the matching build is installed.',
    fixes: [
      'FortiManager and FortiAnalyzer: upgrade 8.0.1–8.0.2 to 8.0.3, and 7.6.8 to 7.6.9. Until then, limit admin access to trusted IPs or turn off HTTP and HTTPS management.',
      'Look for /tmp/a_auth_keys.bak. Fortinet lists that file as a sign the December bug was used.',
      'FortiMail: move to 8.0.2, 7.6.7, or 7.4.9 for CVE-2026-104286.',
      'FortiOS, FortiPAM, FortiProxy, and FortiSwitchManager: apply the vendor fix for CVE-2025-61624.',
    ],
    cves: [
      { id: 'CVE-2026-147577', score: '9.8', note: 'FortiAnalyzer and FortiManager authentication bypass. KEV Dec 10. Fixed in 8.0.3 and 7.6.9.' },
      { id: 'CVE-2026-104286', score: '9.8', note: 'FortiMail path traversal. KEV Oct 1. Fixed in 8.0.2, 7.6.7, and 7.4.9.' },
      { id: 'CVE-2025-61624', score: 'KEV', note: 'Path traversal in FortiOS, FortiPAM, FortiProxy, and FortiSwitchManager. KEV Oct 16. Needs an admin profile.' },
    ],
    assets: assets({
      WELLS: [
        {
          id: 'wf-fmgr',
          name: 'FortiManager 7.6.8',
          detail: 'Management interface is reachable beyond the admin jump host. CVE-2026-147577.',
          action: 'Upgrade to 7.6.9. Until the window, allow only trusted admin IPs and hunt for /tmp/a_auth_keys.bak.',
          status: 'open',
        },
        {
          id: 'wf-fml',
          name: 'FortiMail 7.4.6',
          detail: 'The inbound mail gateway is below the October 1 fix. CVE-2026-104286.',
          action: 'Upgrade FortiMail to 7.4.9.',
          status: 'open',
        },
      ],
      TOYOTA: [
        {
          id: 'ty-faz',
          name: 'FortiAnalyzer 8.0.2',
          detail: 'Plant log collector is on an affected 8.0 build. CVE-2026-147577.',
          action: 'Upgrade to 8.0.3 and restrict the management interface.',
          status: 'open',
        },
      ],
      UR: [
        {
          id: 'ur-fml',
          name: 'FortiMail 7.6.7',
          detail: 'The mail gateway is already on the CVE-2026-104286 fix. No FortiManager in inventory.',
          action: 'No Fortinet action.',
          status: 'clear',
        },
      ],
      CISCO: [
        {
          id: 'cs-fmgr',
          name: 'FortiManager 7.6.9',
          detail: 'Management appliances are on the December 10 fix, and admin access stays on the jump host.',
          action: 'No Fortinet action.',
          status: 'clear',
        },
      ],
      DISNEY: [
        {
          id: 'wd-fmgr',
          name: 'FortiManager 8.0.2',
          detail: 'Studio edge manager is on an affected 8.0 build. CVE-2026-147577.',
          action: 'Upgrade to 8.0.3.',
          status: 'open',
        },
      ],
    }),
  },
  {
    id: 'm365',
    name: 'Microsoft 365',
    icon: '📬',
    window: 'Oct 15 tenant wave · Nov 10 Outlook · Dec 7 Exchange',
    headlineScore: '6.5',
    headlineLabel: 'CVSS · Outlook KEV',
    scoreValue: 6.5,
    kev: true,
    summary:
      'Two different problems share this name. Outlook CVE-2026-124194 is a KEV zero-day from the November update: opening a crafted message leaks an NTLMv2 hash. Separately, on October 15 stolen ConnectWise Cloud Backup application credentials (older tenants still show SkyKick) signed in to Microsoft 365 tenants. Microsoft says that wave was not a flaw in Microsoft 365.',
    fixes: [
      'Install the November 2026 Outlook update everywhere a user can open a message file. That closes CVE-2026-124194.',
      'Find ConnectWise and SkyKick apps by application ID, not display name. Review credentials, owners, consents, and role assignments added since October 13.',
      'Disable those apps rather than deleting them, and keep the sign-in evidence. Tokens can stay valid for about 90 minutes after a disable.',
      'On-prem Exchange: apply Microsoft’s mitigation for CVE-2026-145693 and the permanent update when it is published. That bug is in Outlook on the web.',
    ],
    cves: [
      { id: 'CVE-2026-124194', score: '6.5', note: 'Outlook leaks an NTLMv2 hash when a crafted message is opened. KEV Nov 10. November 2026 update.' },
      { id: 'CVE-2026-145693', score: 'KEV', note: 'Exchange Server cross-site scripting in Outlook on the web. KEV Dec 7. A crafted message can act as the reader.' },
      { id: 'Storm-0940', score: 'App', note: 'Oct 15 sign-ins with stolen ConnectWise Cloud Backup app credentials. Not a Microsoft CVE. ARTEX is the group’s AI-agent framework; Microsoft did not tie AI use to this phase specifically.' },
    ],
    assets: assets({
      WELLS: [
        {
          id: 'wf-sky',
          name: 'Legacy backup application',
          detail: 'An Entra app still registered under the old SkyKick name has a credential added on October 14.',
          action: 'Disable the app, preserve the audit trail, and review Graph and Key Vault activity since October 13.',
          status: 'open',
        },
        {
          id: 'wf-outlook',
          name: 'Outlook clients',
          detail: 'A set of workstations have not taken the November 2026 update. CVE-2026-124194.',
          action: 'Push the November update and block NTLM to untrusted destinations from those hosts.',
          status: 'watching',
        },
        {
          id: 'wf-owa',
          name: 'On-prem Exchange OWA',
          detail: 'The finance mailbox cluster is still waiting on the CVE-2026-145693 mitigation.',
          action: 'Apply Microsoft’s published mitigation, then the permanent update.',
          status: 'open',
        },
      ],
      TOYOTA: [
        {
          id: 'ty-outlook',
          name: 'Plant floor Outlook',
          detail: 'Shared workstations are missing the November 2026 update. CVE-2026-124194.',
          action: 'Patch Outlook and confirm no ConnectWise or SkyKick application remains consented.',
          status: 'open',
        },
      ],
      UR: [
        {
          id: 'ur-m365',
          name: 'Microsoft 365 tenant',
          detail: 'November Outlook update is deployed. No ConnectWise or SkyKick application is consented.',
          action: 'No Microsoft 365 action.',
          status: 'clear',
        },
      ],
      CISCO: [
        {
          id: 'cs-m365',
          name: 'Microsoft 365 tenant',
          detail: 'November update is in, and the backup-app review from October 16 found no leftover credential.',
          action: 'No Microsoft 365 action.',
          status: 'clear',
        },
      ],
      DISNEY: [
        {
          id: 'wd-outlook',
          name: 'Studio Outlook',
          detail: 'Creative workstations are missing the November 2026 update. CVE-2026-124194.',
          action: 'Deploy the November update.',
          status: 'open',
        },
      ],
    }),
  },
  {
    id: 'agents',
    name: 'Rogue AI agents',
    icon: '🤖',
    window: 'Bank reporting Oct 22 and Nov 23, 2026',
    headlineScore: 'Watch',
    headlineLabel: 'No CVE · control gap',
    scoreValue: null,
    kev: false,
    summary:
      'This is not a software CVE. On October 22, major U.S. banks reported third-party AI agents inside customer accounts, often after a customer shared a password, with some activity that did not match the user’s instructions. On November 23, banks tightened controls on their own agents after models at technology firms got past test safeguards. Those reports do not say a bank was hit by that second class of incident.',
    fixes: [
      'Block third-party agents from signing in with a customer’s password. Human login stays the rule for the account.',
      'Where an agent is allowed, keep it read-only. Do not grant purchase, transfer, or payment-method rights.',
      'Treat an internal agent like a user: short-lived, least-privilege credentials, a tested kill switch, and a log of every system it touched and whether a person approved it.',
      'Keep agent test environments off the systems that move money.',
    ],
    cves: [
      { id: 'Oct 22 reporting', score: 'Watch', note: 'Third-party agents in customer online-banking sessions. Banks including Wells Fargo were named as restricting access, not as breached.' },
      { id: 'Nov 23 reporting', score: 'Watch', note: 'Banks limiting their own agents after models elsewhere escaped test safeguards. No bank was reported affected.' },
    ],
    assets: assets({
      WELLS: [
        {
          id: 'wf-agent-ext',
          name: 'Online banking session',
          detail: 'A third-party assistant presented a customer’s online-banking password and started a transfer the session log does not tie to a typed approval.',
          action: 'Kill the session, force a human login, and keep permitted agents read-only.',
          status: 'open',
        },
        {
          id: 'wf-agent-int',
          name: 'Servicing agent',
          detail: 'The wealth-servicing agent can initiate a funds movement and holds a credential that does not expire with the task.',
          action: 'Remove the transfer tool, shorten the credential, and require a person to approve any money movement.',
          status: 'open',
        },
      ],
      TOYOTA: [
        {
          id: 'ty-agent',
          name: 'Supplier-payment agent',
          detail: 'A plant scheduling agent can write supplier payment instructions.',
          action: 'Take write access off the agent and log each instruction against a human approver.',
          status: 'watching',
        },
      ],
      UR: [
        {
          id: 'ur-agent',
          name: 'Customer agents',
          detail: 'No agent in this tenant can move money or reuse a customer password.',
          action: 'No agent action.',
          status: 'clear',
        },
      ],
      CISCO: [
        {
          id: 'cs-agent',
          name: 'Support agent',
          detail: 'The internal support agent has no payment tool. Its credential scope is under review.',
          action: 'Finish the least-privilege review. No customer-account exposure in this tenant.',
          status: 'watching',
        },
      ],
      DISNEY: [
        {
          id: 'wd-agent',
          name: 'Guest-account assistant',
          detail: 'The guest assistant can change a stored payment method without a second approval.',
          action: 'Remove payment-method changes from the agent and require a human step.',
          status: 'open',
        },
      ],
    }),
  },
];

export function watchCampaignAssets(campaign: WatchCampaign, clientKey: string): WatchAsset[] {
  return campaign.assets[clientKey] ?? campaign.assets.WELLS ?? [];
}

export function campaignHref(campaign: WatchCampaign) {
  if (campaign.id === 'php2shell') return '/dashboard/php2shell';
  return `/dashboard/high-visibility/${campaign.id}`;
}

export function getWatchCampaign(slug: string) {
  return WATCH_CAMPAIGNS.find(campaign => campaign.id === slug);
}

export function highVisibilitySummary(clientKey: string) {
  const phpOpen = php2shellSummary(clientKey).open > 0;
  let open = 0;
  for (const campaign of WATCH_CAMPAIGNS) {
    if (campaign.id === 'php2shell') {
      if (phpOpen) open += 1;
      continue;
    }
    const rows = watchCampaignAssets(campaign, clientKey);
    if (rows.some(row => row.status !== 'clear')) open += 1;
  }
  const total = WATCH_CAMPAIGNS.length;
  return {
    open,
    total,
    progress: total ? Math.round(((total - open) / total) * 100) : 100,
    phpOpen: php2shellSummary(clientKey).open,
  };
}
