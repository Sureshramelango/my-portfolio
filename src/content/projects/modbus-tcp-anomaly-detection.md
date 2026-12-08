---
title: "Modbus TCP anomaly detection"
summary: "A Python tool that flags unauthorized Modbus TCP write commands and abnormal register access, mapped to MITRE ATT&CK for ICS."
year: 2026
role: "Solo project"
tags: ["python", "modbus", "mitre att&ck for ics"]
order: 2
draft: false
---

> Placeholder. Replace every blockquote below with your own writing, then delete the quote marks.

## Why Modbus

> What makes Modbus TCP easy to abuse (no authentication, plain writes) and the real intrusions that motivated the project.

## How the detector works

> How it reads packets, what a normal baseline looks like, and the rules for unauthorized writes and abnormal register access.

## Mapping to ATT&CK for ICS

> Which techniques each rule targets, and why you picked them.

## Testing it

> How you built the 20 malicious test sessions and the benign traffic. Be specific about the setup, since your PLC work at W-Industries is what makes this credible.

## Results

> It flagged 18 of 20 malicious sessions with 2 false positives. Explain the two it missed and the two false alarms.

## What I'd do next

> What you would improve: more protocols, live capture, alerting into Wazuh.
