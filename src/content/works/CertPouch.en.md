## Overview

CertPouch is a self-hosted tool for managing DNS and TLS certificates on private networks. A single Go binary manages DNS zones, issues and renews certificates with an existing private certificate authority (CA), and distributes certificates to hosts.

## Why I built it

I used to manage my domains with Python. As I added features, the code became harder to maintain, so I decided to rewrite it in Go. That rewrite became CertPouch.

## Using one inventory for DNS and certificate distribution

The inventory records hostnames, IP addresses, and optional aliases in Google Sheets. CertPouch generates forward and IPv4 reverse zones for NSD from that inventory. Operators can compare a generated zone with the current one before applying a validated version.

The same inventory can control certificate access. In inventory mode, the server checks whether the requesting host's source IP matches the IP associated with the requested certificate name. Operators can explicitly allow other hosts to retrieve it.

## Hosts pull their own updates

The distribution server can publish certificates issued or renewed with the existing CA, as well as certificates that have already been issued. It picks up newly published certificates without restarting. Each host authenticates and uses HTTPS to pull the certificates and private keys it needs. Client authentication supports tokens and mutual TLS.

The client verifies the certificate and key before switching to the new files. If a service action such as a reload fails, it rolls back when a previous version is available. Linux deployments can use systemd to schedule renewals and pulls.

## Technologies

- Go / Linux / systemd
- NSD / Google Sheets
- Private CA / TLS / mutual TLS

See the [CertPouch README](https://github.com/Surigoma/CertPouch/blob/main/README.md) for configuration and operation.
