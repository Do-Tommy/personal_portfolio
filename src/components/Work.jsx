import PathDemo from './PathDemo'
import { Server, TerminalSquare, Activity, Plus, Cable, GitBranch, ShieldCheck, Headphones } from 'lucide-react'

const work = [
  {
    icon: TerminalSquare,
    title: 'Network operations portal',
    featured: true,
    summary: 'I built the portal that 15 engineers use to assign devices to customers, review switch changes, manage IP addresses, and plan cable runs. Replacing the old PHP workflow cut ticket processing time by 40% and saved the team an estimated 100 hours over six months.',
    stack: 'Python · FastAPI · TypeScript · SvelteKit · Ansible · Git',
    details: [
      ['Device allocation and rollback', 'Users can assign devices to customers across multiple switch vendors. The tool verifies the resulting switch configuration and lets users roll back a change.'],
      ['Configuration backups', 'Daily backups cover 100+ devices across vendors. The web viewer shows Git history and line-by-line differences between any two saved configurations.'],
      ['IP address management', 'The portal extracts IP addresses from switch configurations so users can look up and manage addresses without searching individual configuration files.'],
      ['RPKI and authorization letters', 'Users can validate RPKI records and automate their creation and deletion. A template builder generates letters of authorization (LOAs) as PDFs.'],
      ['Cable run calculator', 'Select two cabinets to calculate the cable length for the run and see which panels the route passes through.'],
      ['User management and audit logs', 'The portal brings account management and audit logs together so the team can trace changes back to individual users.']
    ]
  },
  {
    icon: Server,
    title: 'Redundant server cabinets for bare-metal customers',
    summary: 'I designed, racked, and deployed 25 cabinets for bare-metal customers. That included 40-server pods with redundant uplinks to the spine-leaf network.',
    stack: 'Rack layout · Structured cabling · Spine-leaf · Redundant uplinks · Bare-metal provisioning',
    diagram: true,
    details: [
      ['Cabinet buildout', 'The work started with cabinet layout and cable planning. After mounting the equipment, I connected the servers to the leaf switches and automated server setup.'],
      ['Uplink design', 'Each leaf has more than one path upstream. Try taking a link down in this example to see how traffic can reach the other spine.']
    ]
  },
  {
    icon: GitBranch,
    title: 'Multi-tenant EVPN/VXLAN and BGP routing',
    summary: 'One of my most complex deployments was bringing a multi-tenant EVPN/VXLAN fabric into a network that already ran BGP. My routing work spans 12 upstream providers and peers, plus customer sessions.',
    stack: 'BGP · EVPN/VXLAN · OSPF · VLANs · LACP · MLAG · ECMP',
    details: [
      ['Consistent session setup', 'I configured BGP sessions with providers, peers, and customers, then built tools to standardize the setup across requests.'],
      ['Traffic engineering', 'Prefix lists control which routes we accept or advertise. I adjust communities, local preference, and AS-path prepending to influence traffic paths.'],
      ['Production changes', 'During maintenance windows, I migrated core routers and switches and logged commands and device changes. Network diagrams, rack elevations, and cable maps give the support team a record of the physical layout.']
    ]
  },
  {
    icon: Activity,
    title: 'Responding to upstream packet loss',
    summary: 'When an upstream provider experienced heavy packet loss, BGP alerts and logs helped identify the affected path. I changed route preferences to move customer traffic to other providers.',
    stack: 'BGP · ECMP · SNMP · gNMI · Prometheus · Grafana · Syslog',
    details: [
      ['Peer and link health', 'Prometheus collects SNMP and gNMI telemetry for Grafana dashboards. Alerts flag BGP session changes, degraded links, and packet drops on spine and leaf ports.'],
      ['After the incident', 'I improved load balancing so customers had more options for redirecting traffic during an outage. For asymmetric paths, I also adjusted equal-cost multipath routing.']
    ]
  },
  {
    icon: ShieldCheck,
    title: 'DDoS response and network segmentation',
    summary: 'Akvorado lets me investigate traffic spikes by IP address and autonomous system number. I also built automation that polls DDoS provider notifications and applies null routes to affected addresses.',
    stack: 'Akvorado · FortiGate · FortiNAC · 802.1X · ACLs',
    details: [
      ['Abuse response', 'The automation identifies and quarantines abusive IPs and unauthorized traffic.'],
      ['Access policies', 'I redesigned FortiGate policies, deployed access control lists for customers and individual servers, and integrated FortiNAC to segment employee traffic.']
    ]
  },
  {
    icon: Headphones,
    title: 'Customer support and server troubleshooting',
    summary: 'A typical shift includes 5–10 support requests, some in person. My first response averages five minutes. I handle tickets independently and work directly with customers, upstream providers, and hardware vendors.',
    stack: 'Linux · Proxmox · VMware ESXi · RAID · Kayako · Chatwoot · Zammad',
    details: [
      ['Service commitments', 'Our team supports roughly 2,000 servers and 100 network devices across three data centers. The service level agreement covers network uptime, power, and cooling at 99.99%.'],
      ['Isolating failures', 'For a failing optical link, I compare switch diagnostics with monitoring data and logs. For server faults, I run and document hardware tests to distinguish component failures from operating system problems.'],
      ['Linux administration', 'My server work covers hardware and software RAID, partitioning, host networking, SSH, systemd, and iptables on Ubuntu, Debian, and AlmaLinux.'],
      ['Support guides', 'I write knowledge base articles for legacy and new systems and train support staff on the procedures.']
    ]
  },
  {
    icon: Cable,
    title: 'Fiber links between data centers',
    summary: 'I planned, coordinated, and deployed fiber links between data centers. Today I monitor those links and maintain the dark fiber rings and DWDM systems that connect our sites.',
    stack: 'DWDM · 40G/100G optics · OTDR · Fiber splicing',
    details: [
      ['Installation and testing', 'For each deployment, I coordinated the installation and checked that the team followed the required procedures for fiber splicing, cross-connects, and optical testing.'],
      ['Ongoing maintenance', 'When a link shows signs of degradation, I check signal strength with an optical power meter and use an OTDR trace to locate loss along the fiber.']
    ]
  }
]

export default function Work() {
  return <section id="work" className="wrap blockSection">
    <h2>What I built at OpenColo</h2>
    <p className="sub">NOC / Network Engineer · 2024 – present</p>
    {work.map(({icon:Icon,title,summary,stack,details,featured,diagram}) =>
      <details key={title} open={featured}>
        <summary>
          <Icon className="symbol"/>
          <div><h3>{title}</h3><p>{summary}</p><p className="stack">{stack}</p></div>
          <Plus className="plus"/>
        </summary>
        <div className={featured ? 'more portalFeatures' : 'more'}>
          {details.map(([topic,text]) => <div key={topic}><h4>{topic}</h4><p>{text}</p></div>)}
          {diagram && <PathDemo/>}
        </div>
      </details>)}
  </section>
}
