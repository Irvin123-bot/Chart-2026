const services = {
  // FRONTLINE SERVICES - External Services
  certification: {
    title: "Issuance of Certification as Pensioner",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 17 Minutes",
    office: "Legal Staff Office",
    classification: "Simple · G2C – Government to Client",
    whoMayAvail: "All active pensioners / AFP retirees",
    requirements: [
      { item: "Photocopy of AFP Pensioners Identification Card/Unified ID", copies: "1 photocopy (Original must be presented)", where: "Client / Philippine Veterans Affairs Office" },
      { item: "Letter request signed by the retired AFP Personnel / Pensioner", copies: "1 original", where: "Client" }
    ],
    steps: [
      { who: "Client", desc: "Submit required documents to Legal Staff Office Action Clerk", time: "8 minutes" },
      { who: "Action Clerk, Legal Staff Office", desc: "Prepare Certificate", time: "5 minutes" },
      { who: "Action Clerk, Legal Staff Office", desc: "Check and sign the Certification", time: "2 minutes" },
      { who: "Action Clerk, Legal Staff Office", desc: "Record and give the Certificate to the requesting client", time: "2 minutes" }
    ]
  },

  resumption: {
    title: "Resumption of Pension",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 2 Hours 55 Minutes",
    office: "Resumption Branch – Pensioners Assistance Unit",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "Retired military personnel who availed 36 months lump sum",
    requirements: [
      { item: "Pension Account with LOI", copies: "1 photocopy", where: "Authorized Government Servicing Banks (AGSB)" },
      { item: "Unified ID", copies: "1 photocopy", where: "Philippine Veterans Affairs Office (PVAO)" },
      { item: "2x2 latest picture", copies: "1 original", where: "Client" },
      { item: "Proof of Life and Interview through video call", copies: "N/A", where: "Client (for non-appearance)" },
      { item: "Ombudsman Clearance + Legal Opinion", copies: "1 original each", where: "Ombudsman's Office / OTJAG, AFP (if with Ombudsman case)" }
    ],
    steps: [
      { who: "Client", desc: "Submit all required documents", time: "10 minutes" },
      { who: "Resumption NCO, PAU", desc: "Receive and validate submitted documents. For non-appearance: Proof of life confirmation and interview via video call", time: "10 minutes" },
      { who: "Encoder, PAU", desc: "Encoding of details in the PenMIS", time: "10 minutes" },
      { who: "Validation NCO, PAU", desc: "Validation of encoded details in the PenMIS", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval of monthly gains for resumption of pension in the PenMIS", time: "10 minutes" },
      { who: "Resumption NCO, PAU", desc: "Prepare list of AFP pensioners for inclusion in monthly pension payroll", time: "15 minutes" },
      { who: "Resumption NCO, PAU", desc: "Forward list to Information System Unit for validation", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list; if discrepancies noted, return to Resumption NCO", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list to Resumption NCO", time: "5 minutes" },
      { who: "Resumption NCO, PAU", desc: "Prepare transmittal to Operations Division for inclusion in pension payroll", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval and signature of transmittal", time: "5 minutes" },
      { who: "Resumption NCO, PAU", desc: "Forward transmittal to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP for inclusion in monthly pension payroll", time: "5 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature of letter request", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU for recording and dispatch to OJ10, AFP", time: "5 minutes" },
      { who: "Resumption NCO, PAU", desc: "Forward/transmit approved letter request to OJ10, AFP with attached documents", time: "10 minutes" }
    ]
  },

  "resumption-late": {
    title: "Resumption of Pension (Late Submission for more than 3 years)",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 2 Months 10 Days 8 Hours 56 Minutes",
    office: "Retirement and Separation Adjudication Board Branch – Benefits and Gratuity Claims Unit",
    classification: "Highly Technical · G2C - Government to Client",
    whoMayAvail: "Retired military personnel who availed 36 months lump sum",
    requirements: [
      { item: "Pension Account with LOI", copies: "1 photocopy", where: "AGSB" },
      { item: "Unified ID", copies: "1 photocopy", where: "PVAO" },
      { item: "2x2 latest picture", copies: "1 original", where: "Client" },
      { item: "RSAB Result (for more than 3 years)", copies: "1 original, 2 photocopies", where: "PGMC, AFP" },
      { item: "Notarized Affidavit of Delay", copies: "1 original, 2 photocopies", where: "Client / Law Office" },
      { item: "Personal History Statement (PHS)", copies: "1 original, 2 photocopies", where: "PGMC, AFP" },
      { item: "Additional 2 photocopies of Items 1-3", copies: "2 photocopies", where: "Client" }
    ],
    steps: [
      { who: "Client", desc: "Submit all required documents", time: "20 minutes" },
      { who: "Action Clerk, BGCU", desc: "Receive and validate submitted documents", time: "20 minutes" },
      { who: "Action Clerk, BGCU", desc: "Prepare/draft letter to Finance Center for Certificate of Non-Payment", time: "3 minutes" },
      { who: "CO, BGCU", desc: "Approval of letter request", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Forward approved letter to Finance Center, GHQ", time: "3 minutes" },
      { who: "Action Clerk, BGCU", desc: "Prepare/draft letter to Cleansing and Investigation Unit for background investigation", time: "10 minutes" },
      { who: "CO, BGCU", desc: "Approval of letter request", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Forward/transmit approved letter request", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Receive letter request", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Conduct Background Investigation", time: "2 months" },
      { who: "Action Clerk, CIU", desc: "Prepare transmittal for result of background investigation", time: "15 minutes" },
      { who: "CO, CIU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, CIU", desc: "Forward/transmit approved transmittal", time: "3 minutes" },
      { who: "Action Clerk, BGCU", desc: "Receive and check transmittal", time: "3 minutes" },
      { who: "Action Clerk, BGCU", desc: "Contact Secretary of Assistant J1 for RSAB deliberation schedule", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Prepare PowerPoint presentation for RSAB deliberation", time: "1 hour" },
      { who: "RSAB, AFP", desc: "Conduct RSAB deliberation", time: "2 hours" },
      { who: "Action Clerk, BGCU", desc: "Preparation of Minutes of Conference and Resolution", time: "1 hour" },
      { who: "Action Clerk, BGCU", desc: "Route/transmit minutes and resolution for RSAB members' signature", time: "10 days" },
      { who: "Action Clerk, BGCU", desc: "Prepare/draft transmittal to PAU for inclusion in monthly gains", time: "5 minutes" },
      { who: "CO, BGCU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Forward approved transmittal to PAU", time: "3 minutes" },
      { who: "Resumption NCO, PAU", desc: "Receive and validate submitted documents", time: "10 minutes" },
      { who: "Encoder, PAU", desc: "Encoding of details in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, PAU", desc: "Validation of encoded details in PenMIS", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval of monthly gains for resumption in PenMIS", time: "10 minutes" },
      { who: "Resumption NCO, PAU", desc: "Prepare list for inclusion in monthly payroll", time: "15 minutes" },
      { who: "Resumption NCO, PAU", desc: "Forward list to ISU for validation", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list; return if discrepancies noted", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list to Resumption NCO", time: "5 minutes" },
      { who: "Resumption NCO, PAU", desc: "Prepare transmittal to Operations Division for inclusion in pension payroll", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval and signature of transmittal", time: "5 minutes" },
      { who: "Resumption NCO, PAU", desc: "Forward transmittal to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature of letter request", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU for recording and dispatch", time: "5 minutes" },
      { who: "Resumption NCO, PAU", desc: "Forward/transmit approved letter to OJ10, AFP", time: "10 minutes" }
    ]
  },

    "transfer-uncontested": {
    title: "Transfer of Pension (Uncontested Application)",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 3 Months 3 Days 9 Hours 48 Minutes",
    office: "Transfer of Pension Branch – Pensioners Assistance Unit",
    classification: "Highly Technical · G2C - Government to Client",
    whoMayAvail: "Legal Beneficiary of the Deceased Principal Pensioner",
    requirements: [
      { item: "Duly Accomplished Application Form", copies: "1 original, 2 photocopies", where: "PGMC, AFP Office / RLU / website" },
      { item: "Death Certificate with Official Receipt", copies: "1 original, 2 photocopies", where: "Local Civil Registrar / PSA" },
      { item: "Marriage Contract (if deceased is married)", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "CRS Nr 5 (Advisory on Marriages)", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "CRS Nr 4 (CENOMAR)", copies: "1 original, 2 photocopies", where: "PSA (if single or children 18-20 y/o)" },
      { item: "AFP Retired ID/Unified ID of deceased and beneficiaries", copies: "1 original, 2 photocopies", where: "Client / PVAO" },
      { item: "Pension Account", copies: "1 original, 2 photocopies", where: "AGSB" },
      { item: "Birth Certificate (children below 21)", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "Psychiatric Report/Medical Certificate", copies: "1 original, 2 photocopies", where: "Accredited Mental Institute / Hospital" },
      { item: "FOR NON-APPEARANCE:", copies: "", where: "", separator: true },
      { item: "Proof of Life (picture holding current newspaper) and bring the newspaper", copies: "1 original, 2 photocopies", where: "Client" },
      { item: "Notarized Special Power of Attorney (SPA) of representative", copies: "1 original, 2 photocopies", where: "Client" },
      { item: "IF PRINCIPAL PENSIONER IS A DUAL CITIZEN:", copies: "", where: "", separator: true },
      { item: "Oath of Allegiance", copies: "3 photocopies", where: "Consular Office" },
      { item: "Certificate of Naturalization", copies: "3 photocopies", where: "Consular Office" },
      { item: "Order of Approval", copies: "3 photocopies", where: "Consular Office" },
      { item: "Identification Certification", copies: "3 photocopies", where: "Consular Office" },
      { item: "Passport", copies: "3 photocopies", where: "Client / Department of Foreign Affairs" }
    ],
    steps: [
      { who: "Client", desc: "Submit all required documents", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Validate completeness & authenticity of documents", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare/draft transmittal to Legal Staff Office", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval of transmittal", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward approved transmittal to Legal Staff Office with folders", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Receive and check transmittal and folders", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Initial validation to determine if contested/uncontested", time: "15 minutes" },
      { who: "Action Clerk, LSO", desc: "Prepare/draft letter to CIU for background investigation (if discrepancies)", time: "3 minutes" },
      { who: "Chief, LSO", desc: "Approval of letter request", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward/transmit approved letter", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Receive letter request", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Conduct Background Investigation", time: "3 months" },
      { who: "Action Clerk, CIU", desc: "Prepare transmittal for result of BI", time: "15 minutes" },
      { who: "CO, CIU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, CIU", desc: "Forward/transmit approved transmittal", time: "3 minutes" },
      { who: "Action Clerk, LSO", desc: "Receive and check transmittal", time: "3 minutes" },
      { who: "Chief, LSO", desc: "Final validation of transfer applications", time: "1 hour" },
      { who: "Chief Clerk, LSO", desc: "Prepare minutes of conference and resolution for DLB Deliberation", time: "45 minutes" },
      { who: "DLB Board, PGMC", desc: "Conduct Declaration of Legal Beneficiary Board Deliberation", time: "2 hours" },
      { who: "DLB Board, PGMC", desc: "Signatures of Minutes of Conference and Board Resolutions", time: "3 days" },
      { who: "Action Clerk, LSO", desc: "Prepare transmittal for text blast", time: "5 minutes" },
      { who: "Chief, LSO", desc: "Approval of transmittal", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward/transmit approved transmittal", time: "3 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare DF for text blast", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval and Signature of DF", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved DF to ISU for text blast", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Prepare transmittal to PAU", time: "5 minutes" },
      { who: "Chief, LSO", desc: "Approval of transmittal", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward/transmit approved transmittal", time: "5 minutes" },
      { who: "Client", desc: "Submit photocopy of Unified ID and pension account with LOI", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Receive and check submitted documents", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare computation for derivative pension gains", time: "20 minutes" },
      { who: "Encoder, PAU", desc: "Encoding of details in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, PAU", desc: "Validation of encoded details in PenMIS", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval of monthly gains for transfer in PenMIS", time: "10 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Prepare list for inclusion in monthly payroll", time: "15 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Forward list to ISU for validation", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list; return if discrepancies", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list to Transfer Action Clerk", time: "5 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Prepare transmittal to Operations Division", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval and signature of transmittal", time: "5 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Forward transmittal to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature of letter request", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU for recording and dispatch", time: "5 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Forward/transmit approved letter to OJ10, AFP", time: "10 minutes" }
    ]
  },

 "transfer-contested": {
    title: "Transfer of Pension (Contested Application)",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 3 Months 7 Hours",
    office: "Transfer of Pension Branch – Pensioners Assistance Unit",
    classification: "Highly Technical · G2C - Government to Client",
    whoMayAvail: "Legal Beneficiary of the Deceased Principal Pensioner",
    requirements: [
      { item: "Duly Accomplished Application Form", copies: "1 original, 2 photocopies", where: "PGMC, AFP Office / RLU / website" },
      { item: "Death Certificate with Official Receipt", copies: "1 original, 2 photocopies", where: "Local Civil Registrar / PSA" },
      { item: "Marriage Contract (if deceased is married)", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "CRS Nr 5 (Advisory on Marriages)", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "CRS Nr 4 (CENOMAR)", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "AFP Retired ID/Unified ID", copies: "1 original, 2 photocopies", where: "Client / PVAO" },
      { item: "Pension Account", copies: "1 original, 2 photocopies", where: "AGSB" },
      { item: "Legal Opinion", copies: "1 photocopy", where: "OTJAG, AFP" },
      { item: "Psychiatric Report/Medical Certificate", copies: "1 original, 2 photocopies", where: "Accredited Mental Institute / Hospital" },
      { item: "FOR NON-APPEARANCE:", copies: "", where: "", separator: true },
      { item: "Proof of Life (picture holding current newspaper) and bring the newspaper", copies: "1 original, 2 photocopies", where: "Client" },
      { item: "Notarized Special Power of Attorney (SPA) of representative", copies: "1 original, 2 photocopies", where: "Client" },
      { item: "IF PRINCIPAL PENSIONER IS A DUAL CITIZEN:", copies: "", where: "", separator: true },
      { item: "Oath of Allegiance", copies: "3 photocopies", where: "Consular Office" },
      { item: "Certificate of Naturalization", copies: "3 photocopies", where: "Consular Office" },
      { item: "Order of Approval", copies: "3 photocopies", where: "Consular Office" },
      { item: "Identification Certification", copies: "3 photocopies", where: "Consular Office" },
      { item: "Passport", copies: "3 photocopies", where: "Client / Department of Foreign Affairs" }
    ],

    steps: [
      { who: "Client", desc: "Submit all required documents", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Validate completeness & authenticity of documents", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare/draft transmittal to Legal Staff Office", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval of transmittal", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward approved transmittal to LSO", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Initial validation to determine contested/uncontested", time: "15 minutes" },
      { who: "Action Clerk, LSO", desc: "Prepare/draft letter to CIU for BI", time: "3 minutes" },
      { who: "Chief, LSO", desc: "Approval of letter request", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward/transmit approved letter", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Receive letter request", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Conduct Background Investigation", time: "3 months" },
      { who: "Action Clerk, CIU", desc: "Prepare transmittal for result", time: "15 minutes" },
      { who: "CO, CIU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, CIU", desc: "Forward/transmit approved transmittal", time: "3 minutes" },
      { who: "Action Clerk, LSO", desc: "Receive and check transmittal", time: "3 minutes" },
      { who: "Action Clerk, LSO", desc: "Prepare letter to OTJAG for legal opinion", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature of letter", time: "30 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward/transmit letter to OTJAG (legal opinion within 10 days)", time: "10 minutes" },
      { who: "Chief, LSO", desc: "Upon receipt of legal opinion, conduct final validation", time: "1 hour" },
      { who: "Action Clerk, LSO", desc: "Logbook legal opinion for dispatch to PAU", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward legal opinion with folders to PAU", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Contact claimant regarding status; advise to submit Unified ID and pension account if approved", time: "15 minutes" },
      { who: "Client", desc: "Submit photocopy of Unified ID and pension account with LOI", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Receive and check documents", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare computation for derivative pension gains", time: "20 minutes" },
      { who: "Encoder, PAU", desc: "Encoding in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, PAU", desc: "Validation in PenMIS", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval of monthly gains", time: "10 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Prepare list for monthly payroll", time: "15 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Forward list to ISU for validation", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list", time: "5 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Prepare transmittal to Operations Division", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval of transmittal", time: "5 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Forward to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU", time: "5 minutes" },
      { who: "Transfer Action Clerk, PAU", desc: "Forward to OJ10, AFP", time: "10 minutes" }
    ]
  },

    "transfer-late": {
    title: "Transfer of Pension (Late Submission for more than 3 years)",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 2 Months 13 Days 16 Hours 5 Minutes",
    office: "Transfer of Pension Branch – Pensioners Assistance Unit",
    classification: "Highly Technical · G2C - Government to Client",
    whoMayAvail: "Legal Beneficiary of the Deceased Principal Pensioner",
    requirements: [
      { item: "Duly Accomplished Application Form", copies: "1 original, 2 photocopies", where: "PGMC, AFP Office / RLU / website" },
      { item: "Death Certificate with Official Receipt", copies: "1 original, 2 photocopies", where: "Local Civil Registrar / PSA" },
      { item: "Marriage Contract (if deceased is married)", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "AFP Retired ID/Unified ID", copies: "1 original, 2 photocopies", where: "Client / PVAO" },
      { item: "Pension Account", copies: "1 original, 2 photocopies", where: "AGSB" },
      { item: "Barangay Residence Certificate", copies: "1 original, 2 photocopies", where: "Client / Residence Barangay" },
      { item: "Personal History Statement (PHS)", copies: "1 original, 2 photocopies", where: "PGMC, AFP" },
      { item: "Notarized Affidavit of Late Filing", copies: "1 original, 2 photocopies", where: "Notary Public" },
      { item: "FOR NON-APPEARANCE:", copies: "", where: "", separator: true },
      { item: "Proof of Life (picture holding current newspaper) and bring the newspaper", copies: "1 original, 2 photocopies", where: "Client" },
      { item: "Notarized Special Power of Attorney (SPA) of representative", copies: "1 original, 2 photocopies", where: "Client" },
      { item: "IF PRINCIPAL PENSIONER IS A DUAL CITIZEN:", copies: "", where: "", separator: true },
      { item: "Oath of Allegiance", copies: "3 photocopies", where: "Consular Office" },
      { item: "Certificate of Naturalization", copies: "3 photocopies", where: "Consular Office" },
      { item: "Order of Approval", copies: "3 photocopies", where: "Consular Office" },
      { item: "Identification Certification", copies: "3 photocopies", where: "Consular Office" },
      { item: "Passport", copies: "3 photocopies", where: "Client / Department of Foreign Affairs" }
    ],
    steps: [
      { who: "Client", desc: "Submit all required documents", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Validate completeness & authenticity", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare/draft transmittal to BGCU", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval of transmittal", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward to BGCU", time: "5 minutes" },
      { who: "Action Clerk, BGCU", desc: "Receive and validate documents", time: "20 minutes" },
      { who: "Action Clerk, BGCU", desc: "Prepare letter to Finance Center for Certificate of Non-Payment", time: "3 minutes" },
      { who: "CO, BGCU", desc: "Approval of letter", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Forward to Finance Center, GHQ", time: "3 minutes" },
      { who: "Action Clerk, BGCU", desc: "Prepare letter to CIU for background investigation", time: "10 minutes" },
      { who: "CO, BGCU", desc: "Approval of letter", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Forward to CIU", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Receive letter", time: "3 minutes" },
      { who: "Action Clerk, CIU", desc: "Conduct Background Investigation", time: "2 months" },
      { who: "Action Clerk, CIU", desc: "Prepare transmittal for result", time: "15 minutes" },
      { who: "CO, CIU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, CIU", desc: "Forward/transmit", time: "3 minutes" },
      { who: "Action Clerk, BGCU", desc: "Receive and check transmittal", time: "3 minutes" },
      { who: "Action Clerk, BGCU", desc: "Prepare transmittal to LSO for Legal Opinion", time: "3 minutes" },
      { who: "CO, BGCU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Forward to LSO", time: "3 minutes" },
      { who: "Action Clerk, LSO", desc: "Receive and check transmittal", time: "3 minutes" },
      { who: "Action Clerk, LSO", desc: "Prepare letter to OTJAG for legal opinion", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature", time: "30 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward to OTJAG (legal opinion within 10 days)", time: "10 minutes" },
      { who: "Chief, LSO", desc: "Upon receipt, conduct final validation", time: "1 hour" },
      { who: "Action Clerk, LSO", desc: "Logbook legal opinion for dispatch to BGCU", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward legal opinion with folders to BGCU", time: "5 minutes" },
      { who: "Chief, LSO", desc: "If uncontested, final validation of documents", time: "1 hour" },
      { who: "Chief Clerk, LSO", desc: "Prepare minutes and resolution for DLB Deliberation", time: "45 minutes" },
      { who: "DLB Board, PGMC", desc: "Conduct DLB Deliberation", time: "2 hours" },
      { who: "DLB Board, PGMC", desc: "Signatures of Minutes and Resolutions", time: "3 days" },
      { who: "Action Clerk, LSO", desc: "Prepare transmittal to BGCU", time: "5 minutes" },
      { who: "Chief, LSO", desc: "Approval of transmittal", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward/transmit", time: "5 minutes" },
      { who: "Action Clerk, BGCU", desc: "Receive transmittal", time: "5 minutes" },
      { who: "Action Clerk, BGCU", desc: "Contact claimant regarding status; advise to submit Unified ID and pension account if approved", time: "10 minutes" },
      { who: "Client", desc: "Submit photocopy of Unified ID and pension account with LOI", time: "5 minutes" },
      { who: "Action Clerk, BGCU", desc: "Receive and check documents", time: "5 minutes" },
      { who: "Action Clerk, BGCU", desc: "Contact Assistant J1 secretary for RSAB schedule", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Prepare PowerPoint for RSAB deliberation", time: "1 hour" },
      { who: "RSAB, AFP", desc: "Conduct RSAB deliberation", time: "2 hours" },
      { who: "Action Clerk, BGCU", desc: "Preparation of Minutes and Resolution", time: "1 hour" },
      { who: "Action Clerk, BGCU", desc: "Route minutes for RSAB members' signature", time: "10 days" },
      { who: "Action Clerk, BGCU", desc: "Prepare transmittal to PAU for inclusion in monthly gains", time: "5 minutes" },
      { who: "CO, BGCU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, BGCU", desc: "Forward to PAU", time: "3 minutes" },
      { who: "Action Clerk, PAU", desc: "Receive and validate documents", time: "10 minutes" },
      { who: "Encoder, PAU", desc: "Encoding in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, PAU", desc: "Validation in PenMIS", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval of monthly gains", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare list for monthly payroll", time: "15 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward list to ISU", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare transmittal to Operations Division", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval and signature", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward to OJ10, AFP", time: "10 minutes" }
    ]
  },

    ownright: {
    title: "Own Right / Incorporation",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 3 Hours 15 Minutes",
    office: "Pensioners Assistance Unit",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All Legal Beneficiary of the deceased pensioner as provided by law",
    requirements: [
      { item: "Accomplished Pensioners Update Form (PUF)", copies: "1 original", where: "PGMC, AFP Office / website" },
      { item: "Declaration of Legal Beneficiary", copies: "1 photocopy", where: "Major Service JAGO / PGMC, AFP / TJAG" },
      { item: "Death Certificate / Marriage Contract / Birth Certificate", copies: "1 photocopy", where: "PSA" },
      { item: "CRS Form Nr 5 (Advisory on Marriages)", copies: "1 original", where: "PSA (for surviving spouse)" },
      { item: "CRS Form Nr 4 (CENOMAR)", copies: "1 original", where: "PSA (for 18-20 y/o children)" },
      { item: "AFP Pension Account", copies: "1 photocopy", where: "AGSB" },
      { item: "FOR NON-APPEARANCE:", copies: "", where: "", separator: true },
      { item: "Proof of Life (picture holding current newspaper) and bring the newspaper", copies: "1 original", where: "Client" },
      { item: "Notarized Special Power of Attorney (SPA) of representative", copies: "1 original", where: "Client" },
      { item: "IF WITH PRIOR YEAR UNPAID PENSION:", copies: "", where: "", separator: true },
      { item: "Additional 2 photocopies of the above-mentioned requirements", copies: "2 photocopies", where: "Client" },
      { item: "Notarized Affidavit of Delay", copies: "1 original", where: "Client" }
    ],
    steps: [
      { who: "Client", desc: "Submit Documentary Requirements", time: "15 minutes" },
      { who: "Action Clerk, PAU", desc: "Check and validate submitted documents", time: "15 minutes" },
      { who: "Action Clerk, PAU", desc: "Compute amount of pension claims", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Encoding of details in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, PAU", desc: "Validation of encoded details", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval of monthly gains", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare list for inclusion in monthly payroll", time: "25 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward list to ISU for validation", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list; return if discrepancies", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list to PAU", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare transmittal to Operations Division", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval and signature", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP", time: "10 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward/transmit to OJ10, AFP", time: "10 minutes" }
    ]
  },

   restoration: {
    title: "Restoration of Pension",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 3 Months 5 Hours 39 Minutes",
    office: "Restoration Branch – Pensioners Assistance Unit",
    classification: "Highly Technical · G2C - Government to Client",
    whoMayAvail: "Pensioners deleted from the regular pension payroll",
    requirements: [
      { item: "A. PRINCIPAL PENSIONER:", copies: "", where: "", separator: true },
      { item: "Accomplished Pensioners Update Form (PUF)", copies: "1 original, 2 photocopies", where: "PGMC, AFP Office / website" },
      { item: "AFP Pension Account", copies: "1 photocopy", where: "AGSB" },
      { item: "Unified ID", copies: "1 photocopy", where: "Client / PVAO" },
      { item: "B. LEGAL BENEFICIARY PENSIONER:", copies: "", where: "", separator: true },
      { item: "Accomplished Pensioners Update Form (PUF)", copies: "1 original, 1 photocopy", where: "PGMC, AFP Office / website" },
      { item: "Declaration of Legal Beneficiary", copies: "1 photocopy", where: "PGMC, AFP / OTJAG, AFP" },
      { item: "AFP Pension Account", copies: "1 photocopy", where: "AGSB" },
      { item: "CRS Form Nr 5 (Advisory on Marriages - Husband & Wife)", copies: "1 original", where: "PSA" },
      { item: "CRS Form Nr 4 (CENOMAR - 18 to 20 years old Surviving Child Beneficiary/ies pensioners)", copies: "1 original", where: "PSA" },
      { item: "CRS Form Nr 4 (CENOMAR), if deceased principal pensioner is Single", copies: "1 original", where: "PSA" },
      { item: "FOR NON-APPEARANCE:", copies: "", where: "", separator: true },
      { item: "Proof of Life (picture holding current newspaper) and bring the newspaper", copies: "1 original", where: "Client" },
      { item: "Notarized Special Power of Attorney (SPA) of representative", copies: "1 original", where: "Client" },
      { item: "ADDITIONAL REQUIREMENTS IF APPLICANT IS SUBJECT FOR BACKGROUND INVESTIGATION:", copies: "", where: "", separator: true },
      { item: "Notarized Affidavit of Delay", copies: "1 original, 2 photocopies", where: "Client / Law Office" },
      { item: "Birth Certificate", copies: "1 original, 2 photocopies", where: "PSA" },
      { item: "Barangay, Police and NBI Clearance", copies: "1 original, 2 photocopies", where: "Other Government Institution" },
      { item: "2 Valid Government issued ID aside from AFP ID", copies: "1 original, 2 photocopies", where: "Client / Government Office" },
      { item: "Declaration of Legal Beneficiary/ies (For Legal Beneficiary Pensioner Only)", copies: "1 original, 2 photocopies", where: "PGMC, AFP / OTJAG, AFP" }
    ],
    steps: [
      { who: "Client", desc: "Submit all required documents", time: "10 minutes" },
      { who: "Restoration NCO, PAU", desc: "Receive and validate submitted documents", time: "10 minutes" },
      { who: "Restoration NCO, PAU", desc: "Encode and compute unpaid monthly pension", time: "25 minutes" },
      { who: "Restoration NCO, PAU", desc: "If deleted >3 years or subject for BI, prepare transmittal to CIU", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Restoration NCO, PAU", desc: "Forward to CIU for background investigation", time: "5 minutes" },
      { who: "Action Clerk, CIU", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, CIU", desc: "Conduct Background Investigation", time: "3 months" },
      { who: "Action Clerk, CIU", desc: "Prepare transmittal for result", time: "15 minutes" },
      { who: "CO, CIU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Action Clerk, CIU", desc: "Forward/transmit", time: "3 minutes" },
      { who: "Restoration NCO, PAU", desc: "Receive and check transmittal", time: "3 minutes" },
      { who: "Restoration NCO, PAU", desc: "If deletion due to prior marriage/remarriage or legal issues, prepare letter to LSO", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval of transmittal", time: "10 minutes" },
      { who: "Restoration NCO, PAU", desc: "Forward to LSO", time: "3 minutes" },
      { who: "Action Clerk, LSO", desc: "Receive and validate transmittal", time: "5 minutes" },
      { who: "Action Clerk, LSO", desc: "Prepare letter to OTJAG for legal opinion", time: "20 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature", time: "30 minutes" },
      { who: "Action Clerk, LSO", desc: "Forward to OTJAG (legal opinion within 10 days)", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Encoding of details in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, PAU", desc: "Validation of encoded details", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval of monthly gains", time: "10 minutes" },
      { who: "Restoration NCO, PAU", desc: "Prepare list for inclusion and changes in monthly payroll", time: "25 minutes" },
      { who: "Restoration NCO, PAU", desc: "Forward list to ISU for validation", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list; return if discrepancies", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list to PAU", time: "5 minutes" },
      { who: "Restoration NCO, PAU", desc: "Prepare transmittal to Operations Division", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval and signature", time: "5 minutes" },
      { who: "Restoration NCO, PAU", desc: "Forward to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP", time: "10 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU", time: "5 minutes" },
      { who: "Restoration NCO, PAU", desc: "Forward to OJ10, AFP", time: "10 minutes" }
    ]
  },

  underpayment: {
    title: "Underpayment, Overpayment, Prior Claims/Late Filing",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 1 Hour 15 Minutes",
    office: "Other Claims Branch – Pensioners Assistance Unit",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All pension Claimant",
    requirements: [
      { item: "AFP ID / Unified ID", copies: "1 photocopy", where: "Client / PVAO" },
      { item: "Retirement / Posthumous Order", copies: "1 photocopy", where: "Client / NRD, OTAG, AFP" },
      { item: "Declaration of Legal Beneficiary", copies: "1 photocopy", where: "PGMC, AFP / OTJAG, AFP" },
      { item: "Notarized Affidavit of Late Filing", copies: "1 original", where: "Client / Notary Public" },
      { item: "Pension Account", copies: "1 photocopy", where: "AGSB" }
    ],
    steps: [
      { who: "Client", desc: "Submit the required documents", time: "5 minutes" },
      { who: "Computation Clerk, PAU", desc: "Receive and validate submitted documents", time: "5 minutes" },
      { who: "Computation Clerk, PAU", desc: "Confirmation of Retirement Order for amendment", time: "5 minutes" },
      { who: "Computation Clerk, PAU", desc: "Compute the claims amount", time: "15 minutes" },
      { who: "Encoder, PAU", desc: "Encode the details in PenMIS", time: "15 minutes" },
      { who: "Validation NCO, PAU", desc: "Validate the encoded details", time: "20 minutes" },
      { who: "CO, PAU", desc: "Approval", time: "15 minutes" }
    ]
  },

   "living-status": {
    title: "Updating of Pensioner's Living Status",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 17 Minutes (Personal Appearance)",
    office: "Operations Division (Call Center)",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All active pensioners due for updating",
    note: "Updating may also be done via Mail/Courier (27 minutes), Email (23 minutes), or Viber/FB Messenger Video Call (23 minutes) through the Call Center.",
    requirements: [
      { item: "AFP ID / Unified ID", copies: "1 photocopy and present physical ID", where: "Client / PVAO" },
      { item: "Passport ID (if living abroad)", copies: "1 photocopy", where: "Client / DFA" },
      { item: "Proof of Life (if non-appearance)", copies: "1 original", where: "Client" },
      { item: "Special Power of Attorney (if updating is through a representative)", copies: "1 original", where: "Client / Notary Public" },
      { item: "Philippine Contact Number", copies: "N/A", where: "Client" },
      { item: "CRS Form Nr 5 (Advisory on Marriages) for beneficiary spouse only", copies: "1 original", where: "PSA" },
      { item: "CRS Form Nr 4 (CENOMAR) 18 to 20 years old for siblings and children", copies: "1 original", where: "PSA" },
      { item: "AFP Medical Board Certification (to be secured every 5 years for mentally incapacitated beneficiary pensioner)", copies: "1 authenticated copy", where: "AFP Medical Board" },
      { item: "IF PRINCIPAL PENSIONER IS A DUAL CITIZEN:", copies: "", where: "", separator: true },
      { item: "Oath of Allegiance", copies: "1 photocopy", where: "Consular Office" },
      { item: "Certificate of Naturalization", copies: "1 photocopy", where: "Consular Office" },
      { item: "Order of Approval", copies: "1 photocopy", where: "Consular Office" },
      { item: "Identification Certification", copies: "1 photocopy", where: "Consular Office" }
    ],
    steps: [
      { who: "Client", desc: "Present AFP ID/Unified ID and notification from PSA", time: "5 minutes" },
      { who: "Updating Personnel", desc: "Interview, check, and update pensioner's record in AFP PenMIS", time: "5 minutes" },
      { who: "Updating Personnel", desc: "Archive updating requirements", time: "5 minutes" },
      { who: "Updating Personnel", desc: "Inform pensioner of updating status and provide Pensioners Updating Slip (PUS)", time: "2 minutes" }
    ]
  },

  complaints: {
    title: "Handling Complaints / Inquiries",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 18 Minutes (Walk-in) to 18 Days 12 Minutes (Mail/Email)",
    office: "Operations Division (Concerns and Response Section)",
    classification: "Simple to Complex · G2C - Government to Client",
    whoMayAvail: "All AFP pensioners and their beneficiaries",
    requirements: [
      { item: "Letter of Concern / Inquiries", copies: "1 original", where: "Client" },
      { item: "Any documents related to AFP pension", copies: "1 photocopy each (PSA: 1 original)", where: "Client" }
    ],
    steps: [
      { who: "Client (Personal Appearance)", desc: "Present document/s related to AFP pension", time: "3 minutes" },
      { who: "Action Officer", desc: "Interview the client", time: "5 minutes" },
      { who: "Action Officer", desc: "Check and verify pensioner's record in database/system", time: "5 minutes" },
      { who: "Action Officer", desc: "Inform client on status/action taken", time: "5 minutes" },
      { who: "Client (Mail)", desc: "Mail/transmit endorsement letter with documents", time: "2 minutes" },
      { who: "Action Officer", desc: "Check, verify and validate concern/inquiry", time: "5 minutes" },
      { who: "Action Officer", desc: "Call pensioner for further verification", time: "5 minutes" },
      { who: "Action Officer", desc: "Write response letter (if with discrepancy, write request letters to concerned offices)", time: "15 days" },
      { who: "Action Officer", desc: "Endorse to other Agency if not under Center's jurisdiction", time: "3 days" },
      { who: "Client (Email)", desc: "Email letter/inquiries with attachments", time: "3 minutes" },
      { who: "Action Officer", desc: "Check and validate concern and documents", time: "5 minutes" },
      { who: "Action Officer", desc: "Check and verify pensioner's record", time: "5 minutes" },
      { who: "Action Officer", desc: "Send email reply with status", time: "10 minutes" }
    ]
  },

    "unified-id": {
    title: "Validation for Application of Unified ID",
    badge: "FRONTLINE SERVICE",
    subtitle: "External Service · Processing Time: 13 Minutes",
    office: "Cleansing Investigation Unit (CIU)",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All retired military, dependents and beneficiaries",
    requirements: [
      { item: "── FOR RETIRED ──", copies: "", where: "", separator: true },
      { item: "Accomplished Application Form", copies: "1 original", where: "PVAO" },
      { item: "Retirement Order (if no record)", copies: "1 authenticated copy", where: "NRD, OTAG, AFP" },
      { item: "Old pensioner's ID (if for renewal)", copies: "present original ID", where: "Client" },
      { item: "── FOR DEPENDENTS ──", copies: "", where: "", separator: true },
      { item: "Accomplished Application Form", copies: "1 original", where: "PVAO" },
      { item: "Marriage Contract (Spouse)", copies: "1 original", where: "PSA" },
      { item: "Birth Certificate (Child/ren)", copies: "1 original", where: "PSA" },
      { item: "Valid ID", copies: "1 photocopy", where: "Client" },
      { item: "── FOR BENEFICIARIES ──", copies: "", where: "", separator: true },
      { item: "Accomplished Application Form", copies: "1 original", where: "PVAO" },
      { item: "Declaration of Legal Beneficiary", copies: "1 authenticated copy", where: "PGMC, AFP / NRD, OTAG, AFP" },
      { item: "Advisory on Marriages (CRS Form Nr 5)", copies: "1 original", where: "PSA (for spouse)" },
      { item: "Death Certificate of Principal", copies: "1 original", where: "PSA" },
      { item: "FOR NON-APPEARANCE:", copies: "", where: "", separator: true },
      { item: "Proof of Life", copies: "1 original", where: "Client" },
      { item: "Notarized Special Power of Attorney (SPA)", copies: "1 original", where: "Client / Notary Public" }
    ],
    steps: [
      { who: "Client", desc: "Present filled-up application form with attached complete requirements", time: "8 minutes" },
      { who: "Action Officer, CIU", desc: "Endorse client to PVAO for processing of Unified ID", time: "5 minutes" }
    ]
  },

  // INTERNAL SERVICES
  lumpsum: {
    title: "36 Months Lump Sum Claims",
    badge: "PENSION SERVICE",
    subtitle: "Internal Service · Processing Time: 6 Hours 4 Minutes",
    office: "Retirement and Separation Branch – Benefits and Gratuity Claims Unit",
    classification: "Simple · G2G – Government to Government",
    whoMayAvail: "All Retiring Military Personnel",
    requirements: [
      { item: "Endorsement Letter", copies: "1 original, 2 photocopies", where: "Major Services Adjutants / TAS PMD, OTAG, AFP" },
      { item: "Personal Action Form 110", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit / Office Assignment" },
      { item: "AFP Personnel Data Sheet", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit & PSA" },
      { item: "Dependents' Documents", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit & PSA" },
      { item: "Retirement Order", copies: "3 authenticated copies", where: "Major Services Adjutants / OTAG, AFP" },
      { item: "Command/GHQ Unified Clearance", copies: "1 original, 2 photocopies", where: "Last Unit / Major Services Adjutants" },
      { item: "Ombudsman Clearance with Original Receipt", copies: "1 original, 2 photocopies", where: "Office of the Ombudsman" },
      { item: "LBP ATM Account with three specimen signature", copies: "3 photocopies", where: "Retiree (current AFP Payroll account)" },
      { item: "Statement of Service", copies: "1 original, 2 photocopies", where: "Major Services Adjutants / TAS PMD, OTAG, AFP" },
      { item: "Statement of Last Payment", copies: "1 original, 2 photocopies", where: "Major Services Finance Center / FC, GHQ" }
    ],
    steps: [
      { who: "Major Service Adjutants", desc: "Transmit retirement folders to PGMC, AFP", time: "2 minutes" },
      { who: "Action Clerk, BGCU", desc: "Check/receive application and encode to Microsoft Excel for recording", time: "5 minutes" },
      { who: "Encoder & Clearance NCO, BGCU", desc: "Encode data in database and request accounting clearances", time: "10 minutes" },
      { who: "Encoder, BGCU", desc: "Encode data in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, BGCU", desc: "Validate encoded details; return if discrepancies noted", time: "15 minutes" },
      { who: "CO, BGCU", desc: "Check documents and approve data information encoded", time: "5 minutes" },
      { who: "Encoder, BGCU", desc: "Archive documents and encode data in RMIS", time: "15 minutes" },
      { who: "Clearance NCO, BGCU", desc: "Attach Accounting Clearance and forward to DV Generation NCO", time: "1 minute" },
      { who: "DV Generation NCO, BGCU", desc: "Generate Disbursement Voucher and forward to Financial Examiner", time: "1 minute" },
      { who: "Financial Examiner, BGCU", desc: "Examine correctness of amount and forward to CO", time: "3 minutes" },
      { who: "CO, BGCU", desc: "Check and approve DV in PenMIS", time: "2 minutes" },
      { who: "DV Generation NCO, BGCU", desc: "Tracking and printing of transmittal to PPBU", time: "5 minutes" },
      { who: "Processing NCO, PPBU", desc: "Check/receive folder through PenMIS", time: "5 minutes" },
      { who: "Action Clerk, PPBU", desc: "Extract copies as attachment to request release of SARO/NCA", time: "5 minutes" },
      { who: "Action Clerk, PPBU", desc: "Upload deductions for government accountabilities", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Print summary list of claimants", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Prepare STL for release of SARO/NCA", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval of STL and signing of summary list", time: "45 minutes" },
      { who: "Action Clerk, PPBU", desc: "Tracking - encoding of individual DVs to OJ1, AFP", time: "1 minute" },
      { who: "Action Clerk, PPBU", desc: "Forward to OJ1, AFP through EDFS", time: "5 minutes" },
      { who: "Budget NCO, PPBU", desc: "Forward DVs to Pre-Audit Division (PAD, OJ10) for validation", time: "2 hours" },
      { who: "Action Clerk, PPBU", desc: "Upon pre-audit, post deductions", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Upon release of SARO/NCA, print funded list", time: "5 minutes" },
      { who: "Processing NCO, PPBU", desc: "Encode and print Obligation Request (OBr)", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Stamp DVs with OBr number for signature", time: "5 minutes" },
      { who: "Chief, PGMC", desc: "Signing of funded DVs and summary list", time: "45 minutes" },
      { who: "Processing NCO, PPBU", desc: "Track funded DVs and forward to Accounting Center, AFP", time: "1 minute" }
    ]
  },

  direct: {
    title: "Direct Pension",
    badge: "PENSION SERVICE",
    subtitle: "Internal Service · Processing Time: 3 Hours 25 Minutes",
    office: "Retirement and Separation Branch – Benefits and Gratuity Claims Unit",
    classification: "Simple · G2G – Government to Government",
    whoMayAvail: "All Retiring Military Personnel",
    requirements: [
      { item: "Endorsement Letter", copies: "1 original, 2 photocopies", where: "Major Services Adjutants / TAS PMD, OTAG, AFP" },
      { item: "Personal Action Form 110", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit / Office Assignment" },
      { item: "AFP Personnel Data Sheet", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit & PSA" },
      { item: "Dependents' Documents", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit & PSA" },
      { item: "Retirement Order", copies: "3 authenticated copies", where: "Major Services Adjutants / OTAG, AFP" },
      { item: "Command/GHQ Unified Clearance", copies: "1 original, 2 photocopies", where: "Last Unit / Major Services Adjutants" },
      { item: "Ombudsman Clearance with Original Receipt", copies: "1 original, 2 photocopies", where: "Office of the Ombudsman" },
      { item: "ATM Pension Account with LOI", copies: "3 photocopies", where: "Retiree (LBP, Veterans Bank or DBP)" },
      { item: "Statement of Service", copies: "1 original, 2 photocopies", where: "Major Services Adjutants / TAS PMD, OTAG, AFP" },
      { item: "Statement of Last Payment", copies: "1 original, 2 photocopies", where: "Major Services Finance Center / FC, GHQ" }
    ],
    steps: [
      { who: "Major Service Adjutants", desc: "Transmit retirement folders to PGMC, AFP", time: "2 minutes" },
      { who: "Action Clerk, BGCU", desc: "Check/receive application and encode for recording", time: "5 minutes" },
      { who: "Encoder & Clearance NCO, BGCU", desc: "Encode data in database and request accounting clearances", time: "10 minutes" },
      { who: "Encoder, BGCU", desc: "Encode data in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, BGCU", desc: "Validate encoded details; return if discrepancies", time: "15 minutes" },
      { who: "CO, BGCU", desc: "Check documents and approve data", time: "5 minutes" },
      { who: "Encoder, BGCU", desc: "Archive documents and encode data in RMIS", time: "15 minutes" },
      { who: "Clearance NCO, BGCU", desc: "Attach Accounting Clearance and forward to Admin Section", time: "1 minute" },
      { who: "Admin Clerk, BGCU", desc: "Transmit claim folder to PAU", time: "1 minute" },
      { who: "Action Clerk, PAU", desc: "Receive and check transmittal", time: "3 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare list for inclusion in monthly payroll", time: "25 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward list to ISU for validation", time: "5 minutes" },
      { who: "Action Clerk, ISU", desc: "Validate list; return if discrepancies", time: "30 minutes" },
      { who: "Action Clerk, ISU", desc: "Forward validated list to PAU", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare transmittal to Operations Division", time: "5 minutes" },
      { who: "CO, PAU", desc: "Approval and signature", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for OJ10, AFP", time: "10 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signature", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward to OJ10, AFP", time: "10 minutes" }
    ]
  },

   posthumous: {
    title: "Posthumous Pension",
    badge: "PENSION SERVICE",
    subtitle: "Internal Service · Processing Time: 6 Hours 33 Minutes",
    office: "Posthumous Branch – Benefits and Gratuity Claims Unit",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "Legal Beneficiaries of Posthumously Separated / Retired AFP Personnel",
    requirements: [
      { item: "Endorsement Letter", copies: "1 original, 3 photocopies", where: "Major Services Adjutants / TAS PMD, OTAG, AFP" },
      { item: "AFP Beneficiary Data Sheet of Widow/Children/Parents with 2x2 picture", copies: "1 original, 3 photocopies", where: "Client / Last Unit" },
      { item: "Death Certificate from LCR/PSA or Declaration of Presumptive Death with official receipt", copies: "1 original, 3 photocopies", where: "Local Civil Registrar / PSA" },
      { item: "Marriage Contract if the deceased is married; CENOMAR if single with official receipt", copies: "1 original, 3 photocopies", where: "PSA" },
      { item: "Birth Certificate of Deceased Personnel/Widow/Children/Parents with official receipt", copies: "1 original, 3 photocopies", where: "PSA" },
      { item: "CRS Form Nr 5 (Advisory on Marriages) both Deceased Personnel and Widow with official receipt and CRS Form Nr 4 (CENOMAR) for children 18 y/o above", copies: "1 original, 3 photocopies", where: "PSA" },
      { item: "ATM Pension Account with three specimen signature, Letter of Introduction (LOI), Snapshot or Account Information", copies: "4 photocopies", where: "Client (LBP, Veterans Bank or DBP)" },
      { item: "Casualty Report/Incident Report", copies: "1 original, 3 photocopies", where: "Last Unit / Office Assignment" },
      { item: "Line of Duty (LOD) Status Order", copies: "1 original, 3 photocopies", where: "Last Unit / Office Assignment" },
      { item: "Posthumous Ret/Sep Order", copies: "4 photocopies", where: "Major Services Adjutants / OTAG, AFP" },
      { item: "Statement of Service", copies: "1 original, 3 photocopies", where: "Major Services Adjutants / TAS PMD, OTAG, AFP / OTAG, AFP for General Officers" },
      { item: "Statement of Last Payment", copies: "1 original, 3 photocopies", where: "Major Services Finance Center / FC, GHQ for TAS" },
      { item: "Certificate of Beneficiaries", copies: "1 original, 3 photocopies", where: "Major Services Adjutants / TAS PMD, OTAG, AFP" },
      { item: "Declaration of Legal Beneficiaries", copies: "1 original, 3 photocopies", where: "Major Service JAGOs / OTAG, AFP for TAS" },
      { item: "Command Clearance", copies: "1 original, 3 photocopies", where: "Last Unit / Office Assignment / Major Services Adjutants" },
      { item: "REO, AFP Clearance", copies: "1 original, 3 photocopies", where: "Real Estate Office, AFP" },
      { item: "Certification of Non-Payment", copies: "1 original, 3 photocopies", where: "Finance Center, GHQ" },
      { item: "Computation of Arrears/Unpaid Pension", copies: "1 original, 3 photocopies", where: "Action Clerk, Benefits and Gratuity Claims Unit" },
      { item: "Pension Details from Finance Center, General Headquarters", copies: "1 original, 3 photocopies", where: "Finance Center, GHQ" },
      { item: "Accounting Clearance (to be requested by Pension and Gratuity Management Center, AFP)", copies: "1 original, 3 photocopies", where: "Accounting Center, AFP" },
      { item: "AFPRSAB Resolution for late claims (more than 3 years)", copies: "4 photocopies", where: "Major Services Adjutants / PGMC, AFP for PC and TAS" }
    ],
    steps: [
      { who: "Major Service Adjutants", desc: "Transmit posthumous folders to PGMC, AFP", time: "2 minutes" },
      { who: "Action Clerk, BGCU", desc: "Check/receive application and encode for recording", time: "5 minutes" },
      { who: "Encoder, BGCU", desc: "Forward to Encoding Section for encoding in PenMIS", time: "10 minutes" },
      { who: "Validation Clerk, BGCU", desc: "Initial and final validation of encoded data", time: "20 minutes" },
      { who: "Action Clerk, BGCU", desc: "Request issuance of accounting clearance (10-15 working days)", time: "5 minutes" },
      { who: "CO, BGCU", desc: "Approve application for gains/inclusion in AFP Payroll", time: "5 minutes" },
      { who: "Encoder, BGCU", desc: "Archive documents and encode data in RMIS", time: "15 minutes" },
      { who: "Action Clerk, BGCU", desc: "Return to Admin for printing of Report of Changes", time: "5 minutes" },
      { who: "Action Clerk, BGCU", desc: "Process and compute unpaid monthly pension/Arrearages", time: "5 minutes" },
      { who: "DV Generation NCO, BGCU", desc: "Generate Disbursement Voucher for arrearages", time: "1 minute" },
      { who: "Financial Examiner, BGCU", desc: "Examine correctness of amount", time: "3 minutes" },
      { who: "CO, BGCU", desc: "Approve DV", time: "2 minutes" },
      { who: "Action Clerk, BGCU", desc: "Tracking and printing of transmittal to PPBU", time: "5 minutes" },
      { who: "Processing NCO, PPBU", desc: "Check/receive folder through PenMIS", time: "5 minutes" },
      { who: "Action Clerk, PPBU", desc: "Extract copies as attachment to request release of SARO/NCA", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Upload deductions for government accountabilities", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Print summary list and validate", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Prepare letter request for release of SARO/NCA", time: "30 minutes" },
      { who: "Chief, PGMC", desc: "Approval and signing of summary list", time: "45 minutes" },
      { who: "Action Clerk, PPBU", desc: "Tracking - encoding of DVs to OJ1, AFP", time: "1 minute" },
      { who: "Action Clerk, PPBU", desc: "Forward to OJ1, AFP through EDFS", time: "5 minutes" },
      { who: "Budget NCO, PPBU", desc: "Forward DVs to Pre-Audit Division for validation", time: "2 hours" },
      { who: "Action Clerk, PPBU", desc: "Upon pre-audit, post deductions", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Upon release of SARO/NCA, print funded list", time: "5 minutes" },
      { who: "Action Clerk, PPBU", desc: "Prepare Obligation Request (OBr)", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Stamp DVs with OBr number", time: "5 minutes" },
      { who: "Chief, PGMC", desc: "Signing of funded DVs and summary list", time: "45 minutes" },
      { who: "Processing NCO, PPBU", desc: "Track funded DVs and forward to Accounting Center, AFP", time: "1 minute" }
    ]
  },

  refund: {
    title: "Refund of Pension (After Gains)",
    badge: "PENSION SERVICE",
    subtitle: "Internal Service · Processing Time: 1 Hour 43 Minutes",
    office: "Pensioners Assistance Unit",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "Declared beneficiary/ies of the deceased principal pensioner with remaining balance",
    requirements: [
      { item: "Unified ID", copies: "1 photocopy", where: "Client / PVAO" },
      { item: "Declaration of Legal Beneficiary", copies: "1 photocopy", where: "PGMC, AFP / OTJAG, AFP" },
      { item: "Death Certificate of deceased principal pensioner", copies: "1 photocopy", where: "Client / PSA" },
      { item: "Marriage Contract of declared surviving spouse", copies: "1 photocopy", where: "Client / PSA" },
      { item: "Birth Certificate of declared surviving child beneficiary", copies: "1 photocopy", where: "Client / PSA" },
      { item: "Pension Account", copies: "1 photocopy", where: "Client / AGSB" }
    ],
    steps: [
      { who: "Client", desc: "Submit documentary requirements", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Receive and check submitted documents", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Re-computation of refund (if applicable)", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Prepare transmittal to Operations Division for letter of refund", time: "10 minutes" },
      { who: "CO, PAU", desc: "Approval and signature of transmittal", time: "5 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward transmittal to Operations Division", time: "5 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Receive and check transmittal", time: "20 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Prepare letter request for Finance Center, GHQ", time: "5 minutes" },
      { who: "Chief, PGMC", desc: "Notation and approval of letter request", time: "30 minutes" },
      { who: "Action Clerk, Operations Division", desc: "Forward approved letter to PAU for recording and dispatch", time: "10 minutes" },
      { who: "Action Clerk, PAU", desc: "Receive and check approved letter", time: "3 minutes" },
      { who: "Action Clerk, PAU", desc: "Forward/transmit approved letter to Finance Center, GHQ", time: "5 minutes" }
    ]
  },

  commutation: {
    title: "Commutation of Leave Balance for TAS Personnel",
    badge: "PENSION SERVICE",
    subtitle: "Internal Service · Processing Time: 4 Hours 49 Minutes",
    office: "Retirement and Separation Branch – Benefits and Gratuity Claims Unit",
    classification: "Simple · G2G - Government to Government",
    whoMayAvail: "Technical and Administrative Service (TAS) Personnel",
    requirements: [
      { item: "Endorsement Letter", copies: "1 original, 2 photocopies", where: "PMD, OTAG, AFP" },
      { item: "Ombudsman Clearance with Original Receipt", copies: "1 original, 2 photocopies", where: "Office of the Ombudsman" },
      { item: "Command/GHQ Unified Clearance", copies: "1 original, 2 photocopies", where: "Last Unit / Major Services Adjutants" },
      { item: "Latest Statement of Assets, Liabilities, and Net Worth", copies: "3 photocopies", where: "Retiree / Last Unit" },
      { item: "Retirement/Separation Orders", copies: "3 photocopies", where: "PMD, OTAG, AFP" },
      { item: "Commutation of Leave Orders", copies: "3 photocopies", where: "PMD, OTAG, AFP" },
      { item: "Leave Records", copies: "1 original, 2 photocopies", where: "PMD, OTAG, AFP" },
      { item: "Statement of Service", copies: "1 original, 2 photocopies", where: "PMD, OTAG, AFP" },
      { item: "Statement of Last Payment", copies: "1 original, 2 photocopies", where: "Finance Center, GHQ" },
      { item: "LBP ATM Account with three specimen signature", copies: "3 photocopies", where: "Retiree" }
    ],
    steps: [
      { who: "TAS PMD, OTAG, AFP", desc: "Transmit retirement folders to PGMC, AFP", time: "2 minutes" },
      { who: "Action Clerk, BGCU", desc: "Check/receive application and encode for recording", time: "5 minutes" },
      { who: "Encoder & Clearance NCO, BGCU", desc: "Encode data in database and request accounting clearances", time: "10 minutes" },
      { who: "Encoder, BGCU", desc: "Encode data in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, BGCU", desc: "Validation of encoded data", time: "15 minutes" },
      { who: "CO, BGCU", desc: "Check and approve data", time: "5 minutes" },
      { who: "Encoder, BGCU", desc: "Archive documents and encode in RMIS", time: "15 minutes" },
      { who: "Clearance NCO, BGCU", desc: "Attach Accounting Clearance and forward to DV Generation", time: "1 minute" },
      { who: "DV Generation NCO, BGCU", desc: "Generate Disbursement Voucher", time: "1 minute" },
      { who: "Financial Examiner, BGCU", desc: "Examine correctness of amount", time: "3 minutes" },
      { who: "CO, BGCU", desc: "Check and approve DV", time: "2 minutes" },
      { who: "DV Generation NCO, BGCU", desc: "Tracking and printing of transmittal to PPBU", time: "5 minutes" },
      { who: "Processing NCO, PPBU", desc: "Check/receive folder", time: "5 minutes" },
      { who: "Action Clerk, PPBU", desc: "Extract copies for SARO/NCA request", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Upload deductions", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Print summary list", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Prepare STL for release of SARO/NCA", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval of STL", time: "45 minutes" },
      { who: "Action Clerk, PPBU", desc: "Tracking - encoding to OJ1, AFP", time: "1 minute" },
      { who: "Action Clerk, PPBU", desc: "Forward to OJ1, AFP through EDFS", time: "5 minutes" },
      { who: "Budget NCO, PPBU", desc: "Forward DVs to Pre-Audit Division", time: "1 hour" },
      { who: "Action Clerk, PPBU", desc: "Upon pre-audit, post deductions", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Upon release of SARO/NCA, print funded list", time: "5 minutes" },
      { who: "Processing NCO, PPBU", desc: "Encode and print OBr", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Stamp DVs with OBr number", time: "5 minutes" },
      { who: "Chief, PGMC", desc: "Signing of funded DVs", time: "25 minutes" },
      { who: "Processing NCO, PPBU", desc: "Track funded DVs and forward to Accounting Center", time: "1 minute" }
    ]
  },

  separation: {
    title: "Separation Gratuity for TAS Personnel",
    badge: "PENSION SERVICE",
    subtitle: "Internal Service · Processing Time: 4 Hours 49 Minutes",
    office: "Retirement and Separation Branch – Benefits and Gratuity Claims Unit",
    classification: "Simple · G2G - Government to Government",
    whoMayAvail: "Technical Administrative Service Personnel",
    requirements: [
      { item: "Endorsement Letter", copies: "1 original, 2 photocopies", where: "TAS PMD, OTAG, AFP" },
      { item: "Personal Action Form 110", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit" },
      { item: "Separated/Resigned/Reverted Data Sheet", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit & PSA" },
      { item: "Dependents' Documents", copies: "1 original, 2 photocopies", where: "Retiree / Last Unit & PSA" },
      { item: "Separation/Resignation/Reversion Order", copies: "3 authenticated copies", where: "TAS PMD, OTAG, AFP" },
      { item: "Command/GHQ Unified Clearance", copies: "1 original, 2 photocopies", where: "Last Unit / TAS PMD, OTAG, AFP" },
      { item: "Ombudsman Clearance with Original Receipt", copies: "1 original, 2 photocopies", where: "Office of the Ombudsman" },
      { item: "LBP ATM Account with three specimen signature", copies: "3 photocopies", where: "Retiree" },
      { item: "Statement of Service", copies: "1 original, 2 photocopies", where: "TAS PMD, OTAG, AFP" },
      { item: "Statement of Last Payment", copies: "1 original, 2 photocopies", where: "Finance Center, GHQ" }
    ],
    steps: [
      { who: "TAS PMD, OTAG, AFP", desc: "Transmit separation folders to PGMC, AFP", time: "2 minutes" },
      { who: "Action Clerk, BGCU", desc: "Check/receive application and encode for recording", time: "5 minutes" },
      { who: "Encoder & Clearance NCO, BGCU", desc: "Encode data in database and request accounting clearances", time: "10 minutes" },
      { who: "Encoder, BGCU", desc: "Encode data in PenMIS", time: "10 minutes" },
      { who: "Validation NCO, BGCU", desc: "Validation of encoded data", time: "15 minutes" },
      { who: "CO, BGCU", desc: "Check and approve data", time: "5 minutes" },
      { who: "Encoder, BGCU", desc: "Archive documents and encode in RMIS", time: "15 minutes" },
      { who: "Clearance NCO, BGCU", desc: "Attach Accounting Clearance and forward to DV Generation", time: "1 minute" },
      { who: "DV Generation NCO, BGCU", desc: "Generate Disbursement Voucher", time: "1 minute" },
      { who: "Financial Examiner, BGCU", desc: "Examine correctness of amount", time: "3 minutes" },
      { who: "CO, BGCU", desc: "Check and approve DV", time: "2 minutes" },
      { who: "DV Generation NCO, BGCU", desc: "Tracking and printing of transmittal to PPBU", time: "5 minutes" },
      { who: "Processing NCO, PPBU", desc: "Check/receive folder", time: "5 minutes" },
      { who: "Action Clerk, PPBU", desc: "Extract copies for SARO/NCA request", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Upload deductions", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Print summary list", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Prepare letter for release of SARO/NCA", time: "15 minutes" },
      { who: "Chief, PGMC", desc: "Approval of letter request", time: "45 minutes" },
      { who: "Action Clerk, PPBU", desc: "Tracking - encoding to OJ1, AFP", time: "1 minute" },
      { who: "Action Clerk, PPBU", desc: "Forward to OJ1, AFP through EDFS", time: "5 minutes" },
      { who: "Budget NCO, PPBU", desc: "Forward DVs to Pre-Audit Division", time: "60 minutes" },
      { who: "Action Clerk, PPBU", desc: "Upon pre-audit, post deductions", time: "10 minutes" },
      { who: "Processing NCO, PPBU", desc: "Upon release of SARO/NCA, print funded list", time: "5 minutes" },
      { who: "Processing NCO, PPBU", desc: "Encode and print OBr", time: "10 minutes" },
      { who: "Action Clerk, PPBU", desc: "Stamp DVs with OBr number", time: "5 minutes" },
      { who: "Chief, PGMC", desc: "Signing of funded DVs", time: "25 minutes" },
      { who: "Processing NCO, PPBU", desc: "Track funded DVs and forward to Accounting Center", time: "1 minute" }
    ]
  },

 "personnel-data": {
    title: "Updating and Maintenance of Personnel Data",
    badge: "ADMIN SERVICE",
    subtitle: "Internal Service · Processing Time: 3 Hours 26 Minutes",
    office: "Personnel Section – Admin Division",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All PGMC, AFP Personnel",
    requirements: [
      { 
        item: "Accomplished Statement of Assets, Liabilities & Net worth (SALN) Form", 
        copies: "6 copies (Colonel & above)<br>5 copies (2LT to LtCol)", 
        where: "PGMC, AFP Personnel" 
      },
      { 
        item: "Individual Military Personnel File/Civilian Personnel File folders", 
        copies: "3 copies (MPF)<br>2 copies (CPF)", 
        where: "PGMC, AFP Personnel" 
      }
    ],
    steps: [
      { who: "Client", desc: "Submit necessary documents to Admin Division", time: "11 minutes" },
      { who: "Action Clerk, Admin Division", desc: "Secure a copy and archive documents", time: "5 minutes" },
      { who: "Messenger", desc: "Submission of SALN/MPF/CPF to concerned Office with transmittal", time: "3 hours" },
      { who: "Record Officer, Admin Division", desc: "Archive authenticated copies and received transmittals", time: "10 minutes" }
    ]
  },

    "morale-welfare": {
    title: "Morale and Welfare Services",
    badge: "WELFARE SERVICE",
    subtitle: "Internal Service · Processing Time: 5–15 Days",
    office: "Morale and Welfare Section",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All PGMC, AFP Personnel and Dependents",
    requirements: [
      { item: "Accomplished Welfare Assistance Form", copies: "2 copies", where: "PGMC, AFP" },
      { item: "Valid AFP ID / Unified ID", copies: "Original & 1 photocopy", where: "PGMC, AFP" },
      { item: "Death Certificate (if applicable)", copies: "2 copies", where: "PSA" },
      { item: "Educational Assistance Letter Request", copies: "1 copy", where: "Requesting party" },
      { item: "Medical Certificate (for medical assistance)", copies: "1 copy", where: "AFP Medical Center" }
    ],
    steps: [
      { who: "Client", desc: "Submit accomplished Welfare Assistance Form and requirements", time: "10 minutes" },
      { who: "Welfare Clerk", desc: "Verify and evaluate documents", time: "20 minutes" },
      { who: "Welfare Officer", desc: "Review and approve assistance request", time: "1-3 days" },
      { who: "Finance Section", desc: "Process financial assistance release", time: "3-10 days" },
      { who: "Chief, PGMC", desc: "Final approval for large assistance amounts", time: "1-2 days" }
    ]
  },
  "awards-recognition": {
    title: "Awards and Recognition Processing",
    badge: "ADMIN SERVICE",
    subtitle: "Internal Service · Processing Time: 2 Days 3 Hours 21 Minutes",
    office: "Personnel Section – Admin Division",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All PGMC, AFP Personnel",
    requirements: [
      { item: "After Activity Report", copies: "1 photocopy", where: "PGMC, AFP Personnel" },
      { item: "Proposed Citation for Awards", copies: "Depends on number of awards recommended", where: "PGMC, AFP Personnel" },
      { item: "Evaluation Matrix", copies: "Depends on number of awards recommended", where: "PGMC, AFP Personnel" },
      { item: "Board Resolution", copies: "1 original", where: "PGMC, AFP Personnel" }
    ],
    steps: [
      { who: "Client", desc: "Submit documents/request to Admin Division", time: "1 minute", fee: "None", resp: "Action Clerk, Admin Division" },
      { who: "Action Clerk", desc: "Check, validate and review the required documents", time: "1 minute", fee: "None", resp: "Action Clerk, Admin Division" },
      { who: "Action Clerk", desc: "Draft the citation and evaluation matrix of awards", time: "10 minutes", fee: "None", resp: "Action Clerk, Admin Division" },
      { who: "Admin Officer", desc: "Conduct of deliberation board for committee for awards", time: "2 hours", fee: "None", resp: "Admin Officer / Concerned Committees" },
      { who: "Action Clerk", desc: "Draft board resolution", time: "1 hour", fee: "None", resp: "Action Clerk, Admin Division" },
      { who: "Chief, PGMC", desc: "Approval of the recommendation for awards", time: "2 days", fee: "None", resp: "Chief, PGMC" },
      { who: "Record Officer", desc: "Archiving, recording and issuance of copy to concern personnel", time: "10 minutes", fee: "None", resp: "Record Officer, Admin Division" }
    ]
  },

  // REGIONAL LIAISON UNIT SERVICES
  "rlu-receiving": {
    title: "Receiving and Screening of Documents for Various Claims",
    badge: "REGIONAL SERVICE",
    subtitle: "Regional Liaison Unit Service · Processing Time: 2 Hours 43 Minutes",
    office: "Regional Liaison Units",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All active pensioners / claimants",
    note: "See Central Frontline Services for specific requirements",
    requirements: [
      { item: "See Central Frontline Services requirements", copies: "As indicated", where: "As indicated" }
    ],
    steps: [
      { 
        who: "Client", 
        desc: "Submit/Present all required documents and answer questions from RLU personnel", 
        time: "11 minutes",
        fee: "None",
        agencyAction: "Receive & check the completeness of the submitted documents",
        resp: "Client / Regional Liaison Unit Personnel"
      },
      { 
        who: "RLU Personnel", 
        desc: "Conduct interview and validation", 
        time: "5 minutes",
        fee: "None",
        agencyAction: "Conduct interview and validation",
        resp: "Regional Liaison Unit Personnel"
      },
      { 
        who: "RLU Personnel", 
        desc: "Encode and consolidate submitted documents", 
        time: "2 minutes",
        fee: "None",
        agencyAction: "Encode and consolidate the submitted documents",
        resp: "Regional Liaison Unit Personnel"
      },
      { 
        who: "RLU Personnel", 
        desc: "Send all application requirements to Central Office through courier (Every end of week)", 
        time: "2 hours",
        fee: "None",
        agencyAction: "Send all application requirements to Central Office through courier",
        resp: "Regional Liaison Unit Personnel"
      },
      { 
        who: "RLU Personnel", 
        desc: "Request update on status of application/claims", 
        time: "15 minutes",
        fee: "None",
        agencyAction: "Request update on the status of application/claims",
        resp: "Regional Liaison Unit Personnel"
      },
      { 
        who: "RLU Personnel", 
        desc: "Relay update to concerned pensioner/claimant thru SMS/Call", 
        time: "10 minutes",
        fee: "None",
        agencyAction: "Relay the update to the concern pensioner/claimant thru SMS/Call",
        resp: "Regional Liaison Unit Personnel"
      }
    ]

  },

  "rlu-updating": {
    title: "Updating of Pensioner's Living Status/Records",
    badge: "REGIONAL SERVICE",
    subtitle: "Regional Liaison Unit Service · Processing Time: 17 Minutes (Personal Appearance)",
    office: "Regional Liaison Units",
    classification: "Simple · G2C - Government to Client",
    whoMayAvail: "All active pensioners due for updating",
    note: "Updating may also be done via Mail/Courier (27 minutes), Email (23 minutes), or Viber/FB Messenger Video Call (23 minutes).",
    requirements: [
      { item: "AFP ID / Unified ID", copies: "1 photocopy and present physical ID", where: "Client / PVAO" },
      { item: "Passport ID (if living abroad)", copies: "1 photocopy", where: "Client / DFA" },
      { item: "Proof of Life (if non-appearance)", copies: "1 original", where: "Client" },
      { item: "Notarized Special Power of Attorney", copies: "1 original", where: "Client / Notary Public (if through representative)" },
      { item: "Philippine Contact Number", copies: "N/A", where: "Client" }
    ],
    steps: [
      { who: "Client", desc: "Present AFP ID/Unified ID and PSA notification", time: "5 minutes" },
      { who: "RLU Personnel", desc: "Interview, check, and update pensioner's record in AFP PenMIS", time: "5 minutes" },
      { who: "RLU Personnel", desc: "Archive updating requirements", time: "5 minutes" },
      { who: "RLU Personnel", desc: "Inform pensioner of updating status and provide PUS", time: "2 minutes" }
    ]
  }
};

const mandateContent = {
  mandate: {
    title: 'Mandate',
    html: `<div class="mandate-text">
      <strong>Armed Forces of the Philippines General Headquarters General Order Nr 1259 dated 17 October 2005.</strong>
      Implement policies, rules and regulations and provisions of
      <strong>Republic Act 340, Presidential Decree 1638</strong> and other pertinent laws.
    </div>`
  },
  vision: {
    title: 'Vision',
    html: `<div class="mandate-text">
      To effectively and efficiently manage a <strong>credible pension and gratuity system</strong>
      that is technologically driven and progressively responsive to the needs of retiring AFP
      personnel and their dependents.
    </div>`
  },
  mission: {
    title: 'Mission',
    html: `<div class="mandate-text">
      To manage the retirement and separation benefits funds of the AFP Personnel and their
      beneficiaries in accordance with the provisions of the
      <strong>General Appropriations Act (GAA)</strong> and other laws governing the retirement
      and separation benefits of the AFP in order to ensure proper utilization of AFP pension funds.
    </div>`
  },
  pledge: {
    title: 'Service Pledge',
    html: `<div class="mandate-text" style="margin-bottom:8px;">We Commit to:</div>
    <ul class="mandate-list">
      <li>Promulgate policies, rules and regulations, subject to the approval of the Secretary of the Department of National Defense, implementing the provisions of RA 340 and PD 1638 and other laws governing the retirement and separation benefits of AFP personnel.</li>
      <li>Systematically and expeditiously process and monitor and approve all financial claims and payments made to a retired or separated AFP personnel and their authorized beneficiary/ies in accordance to the provisions of appropriate retirement law.</li>
      <li>Maintain database and serve as repository of the records of all pensioners and separated military personnel.</li>
      <li>With the assistance of other AFP Units and other Government Agencies, periodically accounts and monitors status of existing pensioners in order to determine if retiree/qualified beneficiary/ies is/are still qualified to receive pension benefits.</li>
      <li>Assist retired or separated military personnel and their authorized beneficiary/ies in availing services due to them from other AFP Offices/Units.</li>
      <li>Prepare financial and budgetary requirements for the management of pension funds and payment of pension for AFP Retirees and their qualified beneficiary/ies.</li>
      <li>Investigate and file appropriate charges against persons violating the provisions of RA 340, PD 1638 and other pertinent laws pertaining to retirement and separation benefits of the AFP personnel.</li>
    </ul>`
  }
};

function toggleTab(id) {
  const content = document.getElementById('tab-' + id);
  const btn = document.getElementById('btn-' + id);
  const isOpen = content.classList.contains('open');
  document.querySelectorAll('.mandate-content').forEach(c => c.classList.remove('open'));
  document.querySelectorAll('.mandate-tab').forEach(t => t.classList.remove('open'));
  if (!isOpen) {
    content.classList.add('open');
    btn.classList.add('open');
  }
}

function openModal(id) {
  const s = services[id];
  if (!s) return;
  document.getElementById('modalBadge').textContent = s.badge || 'SERVICE';
  document.getElementById('modalTitle').textContent = s.title;
  document.getElementById('modalSubtitle').textContent = s.subtitle;
  document.getElementById('modalMeta').innerHTML = `
    <div class="meta-item"><div class="meta-label">Office / Division</div><div class="meta-value">${s.office}</div></div>
    <div class="meta-item"><div class="meta-label">Classification</div><div class="meta-value">${s.classification}</div></div>
    <div class="meta-item"><div class="meta-label">Who May Avail</div><div class="meta-value">${s.whoMayAvail}</div></div>
  `;

  const reqRows = s.requirements.map(r => {
    if (r.separator) return `<tr class="req-separator"><td colspan="3">${r.item}</td></tr>`;
    return `<tr><td>${r.item}</td><td style="white-space:nowrap;color:var(--muted)">${r.copies}</td><td>${r.where}</td></tr>`;
  }).join('');

  document.getElementById('modalLeft').innerHTML = `
    <div class="col-title">📋 Checklist of Requirements</div>
    <table class="req-table">
      <thead><tr><th>Requirement</th><th>Copies</th><th>Where to Secure</th></tr></thead>
      <tbody>${reqRows}</tbody>
    </table>
    ${s.note ? `<div style="margin-top:16px;padding:12px 16px;background:#fff8e1;border-left:4px solid var(--gold);border-radius:5px;font-size:0.9rem;color:var(--muted);">📝 <strong>Note:</strong> ${s.note}</div>` : ''}
  `;

  const stepsHtml = s.steps.map((st, i) => `
    <div class="process-step">
      <div class="step-connector">
        <div class="step-circle">${i + 1}</div>
        <div class="step-line"></div>
      </div>
      <div class="step-content">
        <div class="step-who">${st.who}</div>
        <div class="step-desc">${st.desc}</div>
        <div class="step-meta">⏱ ${st.time}</div>
      </div>
    </div>
  `).join('');

  document.getElementById('modalRight').innerHTML = `
    <div class="col-title">⚙️ Process Flow</div>
    <div class="process-steps">${stepsHtml}</div>
  `;

  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalLeft').scrollTop = 0;
  document.getElementById('modalRight').scrollTop = 0;
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

function openMandateModal(key) {
  const data = mandateContent[key];
  document.getElementById('mandateModalTitle').textContent = data.title;
  document.getElementById('mandateModalBody').innerHTML = data.html;
  document.getElementById('mandateOverlay').classList.add('active');
}

function closeMandateModal(event) {
  if (!event || event.target === document.getElementById('mandateOverlay')) {
    document.getElementById('mandateOverlay').classList.remove('active');
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMandateModal();
});