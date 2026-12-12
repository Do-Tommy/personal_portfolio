import { GitBranch, Cable, Code2, Radio, ShieldCheck, Server } from 'lucide-react'

const groups = [
  [GitBranch, 'Routing & switching', 'Multi-tenant spine-leaf networks, BGP policy, provider peering, and traffic engineering.', 'BGP, OSPF, IPv4/IPv6, EVPN, VXLAN, VLANs, VRFs, LACP, MLAG, ECMP, RPKI'],
  [Cable, 'Optical transport', 'Planning fiber routes, coordinating installations, and monitoring optical links between data centers.', 'DWDM, 40G/100G optics, OTDR, power meters, fiber splicing, cross-connects'],
  [Code2, 'Network automation', 'Multi-vendor provisioning, configuration verification, rollback, and REST APIs for network tools.', 'Python, Ansible, Jinja2, Bash, Git, FastAPI, TypeScript, SvelteKit'],
  [Radio, 'Observability', 'BGP incident response, DDoS monitoring by IP and ASN, and packet loss analysis.', 'Akvorado, Prometheus, Grafana, SNMP, gNMI, syslog, Wireshark'],
  [ShieldCheck, 'Security & access', 'Firewall policy, endpoint access control, and quarterly SOC 2 evidence collection.', 'FortiGate, FortiNAC, FortiEMS, 802.1X, ACLs'],
  [Server, 'Platforms & systems', 'Bare-metal deployments, Linux administration, hardware diagnostics, and virtualization.', 'Nokia SR Linux, Nokia SR OS, Arista, Huawei, Ubuntu, Debian, AlmaLinux, RAID, Proxmox, ESXi, Docker']
]

export default function Skills() {
  return <section id="skills" className="tint"><div className="wrap blockSection">
    <h2>Technical skills</h2>
    <div className="gridCards">{groups.map(([Icon,title,body,tools]) =>
      <article key={title}><Icon className="symbol"/><h3>{title}</h3><p>{body}</p><p className="tools">{tools}</p></article>)}</div>
  </div></section>
}
