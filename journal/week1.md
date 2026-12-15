[← Back to Course Journal](../README.md)

<div align="center">

# Week 01: Foundation on Full Stack Tools & Technologies

![Week](https://img.shields.io/badge/Week-01-blue?style=flat-square)
![Status](https://img.shields.io/badge/Status-Completed-2ea44f?style=flat-square)
![Topic](https://img.shields.io/badge/Focus-Web%20Foundations-orange?style=flat-square)

</div>

---

## Study Experiment Overview

Explored the foundational mechanics of how the web works under the hood—from typing a URL into a browser to receiving and parsing structured data from a server.

---

## Core Concepts Covered

### 1. How the Browser Works
A web browser acts as the client that requests, interprets, and renders web resources.
* **Networking:** Sends HTTP/HTTPS requests to servers and downloads HTML, CSS, JS, and media assets.
* **Rendering Engine:** Parses HTML into the **DOM** (Document Object Model) and CSS into the **CSSOM**, then combines them into a Render Tree to paint pixels on screen.
* **JavaScript Engine:** Executes scripts (e.g., V8 in Chrome, SpiderMonkey in Firefox) to handle interactivity and dynamic updates.

---

### 2. DNS (Domain Name System)
DNS translates human-readable domain names (like `example.com`) into machine-readable IP addresses (like `93.184.216.34`).

**Resolution Flow:**
1. Browser checks local cache and OS hosts file.
2. Query goes to the **DNS Resolver** (usually your ISP or `8.8.8.8`).
3. Resolver queries **Root Server** → **TLD Server** (`.com`, `.org`) → **Authoritative Name Server**.
4. The IP address is returned, allowing the browser to open a connection to the target server.

---

### 3. HTTP vs. HTTPS
**HTTP** (HyperText Transfer Protocol) is the stateless request-response protocol used to transfer data between client and server. **HTTPS** adds a security layer using **TLS/SSL** encryption.

| Feature | HTTP | HTTPS |
| :--- | :--- | :--- |
| **Security** | Plaintext (vulnerable to eavesdropping) | Encrypted via TLS/SSL |
| **Default Port** | `80` | `443` |
| **Certificates** | Not required | Requires SSL/TLS certificate from a CA |
| **Use Case** | Local testing / non-sensitive static pages | Production sites, logins, payments, APIs |

<details>
<summary><b>Common HTTP Methods & Status Codes</b></summary>
<br>

* **Methods:** `GET` (read), `POST` (create), `PUT` / `PATCH` (update), `DELETE` (remove)
* **Status Codes:** `200 OK` • `201 Created` • `301 Moved Permanently` • `400 Bad Request` • `404 Not Found` • `500 Internal Server Error`

</details>

---

### 4. Data Exchange Formats: JSON vs. XML

| Feature | JSON | XML |
| :--- | :--- | :--- |
| **Full Form** | JavaScript Object Notation | eXtensible Markup Language |
| **Syntax** | Lightweight key-value pairs | Verbose opening & closing tags |
| **Parsing** | Native in JavaScript (`JSON.parse`) | Requires an XML parser |
| **Primary Use** | Modern REST APIs, configs, NoSQL (MongoDB) | Legacy enterprise systems, SOAP, RSS, SVG |

**JSON Example:**
```json
{
  "course": "Full Stack Technologies",
  "week": 1,
  "topics": ["Browser", "DNS", "HTTP", "JSON"]
}
