# Encryptool

A private, browser-based toolbox of **17 cryptography and developer utilities** across four categories. Every tool runs entirely client-side with the Web Crypto API — nothing is uploaded and there is no backend.

## Tools

**Cryptography & Security (8)**
- Hash Generator (SHA-1/256/384/512, text or file, verification)
- Hash Identifier (length/alphabet heuristics, modular crypt formats)
- HMAC Generator (sign + verify, SHA family, hex/Base64)
- AES Encryption (AES-256-GCM, PBKDF2-SHA256, v1 payload format)
- RSA & ECC Key Workbench (RSA-OAEP + ECDSA keygen, PEM export, encrypt/decrypt)
- Password Generator (secure random, entropy scoring)
- Checksum Generator (CRC-32, CRC-16/CCITT-FALSE, Adler-32)
- Key Derivation Workbench (PBKDF2 + HKDF)

**Encoding & Data (4)**
- Base64 Encoder & Decoder (standard + Base64URL, full Unicode)
- URL Encoder & Decoder (component + full-URL modes)
- JSON Formatter & Validator (format/minify, key sorting, line/column errors)
- JWT Decoder (header, claims, expiry, algorithm warnings)

**Networking & Identifiers (3)**
- IP Subnet Calculator (CIDR, netmask, host range, binary view)
- UUID Generator (v4 bulk generation + validator)
- Timestamp Converter (Unix s/ms/µs ↔ ISO/UTC/local, live clock)

**Generators & Productivity (2)**
- QR Code Generator (PNG/SVG download, error correction levels)
- Username Generator (styles, digits, leetspeak)

## Stack

- React 19 + TypeScript, React Router 7
- Vite 8
- Hand-written CSS design system with light/dark themes (no UI framework)
- Web Crypto API for all cryptographic operations, `qrcode` for QR rendering

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # typecheck + production build
npm run preview  # serve the build
```

`npm run dev`, `build` and `preview` go through `scripts/run-vite.mjs`, which runs the local Vite CLI and, if Rolldown's native binary dies with `Illegal instruction (core dumped)`, retries automatically with the WebAssembly binding (same output, slower build). That crash means the CPU is missing instructions the prebuilt native binary needs — common on pre-Haswell Intel, older AMD, and VMs that don't pass AVX2 through.

## Structure

```
src/
  components/   layout, search dialog, UI primitives, icons
  data/         tool + category metadata (single source of truth)
  lib/          crypto helpers, SEO hook, search scoring
  pages/        home, directory, category, tool, about, privacy, 404
  tools/        one component per tool + registry
public/         robots.txt, sitemap.xml, favicon
```

Add a tool by creating `src/tools/MyTool.tsx`, registering it in `src/tools/registry.ts`, and adding its metadata to `src/data/tools.ts` — routing, search, category listings and related-tool links follow automatically.
