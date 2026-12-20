# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: IT and infrastructure managers at mid-size and large companies in Brazil (the existing client base includes agro-industrial groups). They are evaluating an outside vendor for on-site technical support, allocated technicians, or a specific infrastructure project, and the job on the site is to judge whether W.O Network is credible enough to contact, then send a request.

Secondary: job candidates, routed to the external careers page (https://wonetwork.vagas.solides.com.br).

## Product Purpose

Marketing site for W.O Network, an IT services company founded on 3 August 2000. It presents the service portfolio and turns qualified visitors into leads through the contact form. Success means IT managers reach the contact form with enough confidence to request a conversation.

## Positioning

- **Track record since 2000.** More than 25 years in operation is the main proof of stability.
- **On-site and allocated staff.** Field Service: technicians work inside the client's company, and can stay allocated there for ongoing support. This is presence, not only a remote helpdesk.

## Operating Context

Visitors typically arrive while scoping a support contract or an infrastructure project, often on a desktop at work, and compare W.O Network against other Brazilian IT providers before reaching out.

## Capabilities and Constraints

Services, as stated in current site copy:
- Suporte Técnico / Field Service, including allocated professionals.
- Projetos: Fortigate firewall and network security, infrastructure support for SAP S/4HANA projects, WSUS, Active Directory migration, VMware and Hyper-V virtualization.
- Fibra óptica: optical connectorization, fusion and certification.
- Infraestrutura: structured cabling, rack organization, network parts (cables, connectors, switches, routers).
- Governança de TI: policies, asset monitoring, best-practice alignment.
- Computer maintenance; Windows and Linux consulting.

Technical constraints:
- Next.js 14 (App Router), Tailwind CSS, single-page site with anchor sections.
- Lead capture is the contact form posting to `/api/send-email` (AWS SES SMTP via nodemailer) and delivering to contato@wonetwork.com.br. Keep it.

Language: Portuguese (pt-BR) is primary. An English version is wanted but not yet decided or scheduled.

## Brand Commitments

- Name: W.O Network.
- Brand yellow `#ffc929` and the logo (`public/images/wo.png`) are binding.

## Evidence on Hand

- Founding date: 3 August 2000.
- Team certification badges in `public/images/`: ITIL (`itil.png`), COBIT (`cobit.png`), ISO 20000 (`itsm20000.png`), Azure AZ-900 (`az900.png`), Azure Architect (`azure-arch.png`).
- Client logos in `public/images/` (Citrosuco, Fischer, Terral). Public use is not confirmed. The Customers section is currently removed. Do not show them without approval.
- No testimonials, case studies, metrics, or pricing exist. Do not invent any.

## Product Principles

1. Prove reliability with real facts: years in operation, real services, real certifications. Never inflate claims.
2. Show presence. The visitor should understand that W.O Network people work on site, not only remotely.
3. Speak to IT managers in their own terms: name the concrete technologies and services.
4. Every path leads to the contact form.
