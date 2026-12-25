import type { ToolContent } from '../content-types'

export const generatorsContent: Record<string, ToolContent> = {
  'qr-code-generator': {
    seoTitle: 'QR Code Generator: Free PNG & SVG Download',
    metaDescription:
      'Create a QR code for a link or plain text and download it as PNG or SVG. Adjust size, margin and error correction. Generated locally in your browser.',
    keywords: [
      'qr code generator',
      'free qr code',
      'qr code png download',
      'qr code svg',
      'url to qr code',
      'qr code error correction',
      'high resolution qr code',
      'make qr code online',
    ],
    sections: [
      {
        heading: 'How much data fits in a QR code',
        paragraphs: [
          'A QR code stores text, not a webpage. When a phone scans it, the phone decides what to do with that text, which is why a URL should include the scheme, such as https://, or some scanners will treat it as a search query. Shorter content produces a less dense code that is easier to scan from a distance.',
          'Version 1 through version 40 of the specification handle increasingly large payloads, up to a few thousand characters. Practical codes stay far below that, because density and scan reliability trade off against each other, especially when printed small.',
        ],
      },
      {
        heading: 'Choosing an error correction level',
        paragraphs: [
          'QR codes carry Reed-Solomon error correction, which lets a scanner recover data even when part of the pattern is damaged. Level L tolerates about 7 percent loss, M about 15 percent, Q about 25 percent and H about 30 percent. Higher levels add redundancy, which makes the pattern denser for the same payload.',
          'Use L or M for clean digital display, Q for a printed flyer that might get scuffed, and H when you plan to put a logo in the middle of the code. Always scan the final printed size before ordering a print run; a code that works on screen can fail at 2 cm wide.',
        ],
      },
      {
        heading: 'PNG or SVG, and quiet zones',
        paragraphs: [
          'PNG is a raster image with fixed pixels, which is fine for a slide or a web page at a known size. SVG is vector, so it stays sharp at any print resolution. Use SVG for anything that will be printed, and export PNG at a generous size for screens.',
          'The quiet zone is the empty border around the pattern. Scanners need it to locate the code, so do not crop it away when placing the image in a design. A margin of four modules is the standard minimum.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is the QR code generated on a server?',
        a: 'No. The image is rendered locally in your browser, so the URL or text you encode is never transmitted. That matters for internal links and anything containing a token.',
      },
      {
        q: 'Do QR codes expire?',
        a: 'A static QR code contains the data itself and never expires. Dynamic QR codes point to a short redirect URL that can be changed or disabled, which is why services can charge for them.',
      },
      {
        q: 'Can I put a logo in the middle?',
        a: 'You can, if you use a high error correction level such as H and keep the logo small. Test the result with several phones before printing, because coverage that looks fine on screen may block too much data.',
      },
      {
        q: 'Why does my QR code fail to scan?',
        a: 'The usual causes are low contrast, a missing quiet zone, printing too small, or glare. Use dark modules on a light background and keep the code at least 2 cm wide for close scanning.',
      },
    ],
    guide: {
      slug: 'qr-code-error-correction',
      title: 'QR codes that actually scan: size, contrast and error correction',
      seoTitle: 'QR Codes That Actually Scan: Size, Contrast & Errors',
      description:
        'How error correction levels work, how large a printed QR code needs to be, and why quiet zones and contrast decide whether a scan succeeds.',
      keywords: [
        'qr code error correction',
        'qr code size',
        'qr code not scanning',
        'qr code quiet zone',
        'print qr code',
      ],
      datePublished: '2026-11-16',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'Generating a QR code takes a second. Making one that scans reliably on a poster, a receipt or a phone screen at arm length takes a few small decisions about payload, redundancy and physical size.',
      sections: [
        {
          heading: 'Less data means a more forgiving code',
          paragraphs: [
            'A QR code is a grid of modules, and the grid grows as the payload grows. A short URL might fit in a 21 by 21 grid, while a long URL with tracking parameters can push it to 41 by 41 or more. Smaller grids mean larger modules for the same printed area, which is exactly what makes scanning easy.',
            'If a code is failing, shortening the content is the most effective fix. Replace a long tracking URL with a short one, remove unnecessary parameters, and avoid encoding a full paragraph when a single link would do.',
          ],
          example: {
            title: 'Worked example: fit a URL into a QR code',
            steps: [
              'The URL https://example.com is 19 bytes. Version 1 at level M holds only 14 bytes, so a 21×21 grid is not enough at that level.',
              'Version 2 at level M holds 26 bytes, so the 19-byte URL fits a 25×25 grid. At level Q, the same version holds 20 bytes, so it still fits with 1 byte to spare.',
              'At level H, version 2 holds 14 bytes, so the URL moves to version 3, a 29×29 grid. Higher redundancy costs grid size.',
              'With the standard 4-module quiet zone on each side, version 2 needs 33 modules across and version 1 needs 29. Printed 3 cm wide, each version 2 module is about 0.9 mm and each version 1 module is about 1.0 mm.',
            ],
            result:
              'The 19-byte URL fits version 2 at Q (25×25) and needs version 3 at H (29×29). A shorter URL gives larger modules and a more reliable scan.',
          },
        },
        {
          heading: 'Redundancy buys tolerance',
          paragraphs: [
            'Reed-Solomon coding lets the scanner reconstruct missing modules. Level H survives roughly 30 percent damage, which covers a logo, a smudge or a folded corner. The cost is a denser pattern for the same data, so the choice is a balance between physical robustness and module size.',
            'For a code displayed on a screen, L or M is usually right. For print that will be handled, Q is a sensible middle ground. Reserve H for designs with an overlay or for environments where damage is likely.',
          ],
          table: {
            caption: 'Error correction levels and byte-mode capacity (versions 1 to 3)',
            columns: ['Level', 'Recovery capacity', 'Version 1 (21×21)', 'Version 2 (25×25)', 'Version 3 (29×29)'],
            rows: [
              ['L', 'About 7%', '17 bytes', '32 bytes', '53 bytes'],
              ['M', 'About 15%', '14 bytes', '26 bytes', '42 bytes'],
              ['Q', 'About 25%', '11 bytes', '20 bytes', '32 bytes'],
              ['H', 'About 30%', '7 bytes', '14 bytes', '24 bytes'],
            ],
          },
        },
        {
          heading: 'Physical reality: size, contrast and light',
          paragraphs: [
            'A common rule is that the scanning distance in centimetres should be about ten times the code width, so a 2 cm code works at roughly 20 cm. Posters read from several metres need codes 20 cm or more across.',
            'Keep dark modules on a light background, avoid inverted colours for older scanners, and leave the quiet zone empty. Matte paper beats glossy under bright lights, and a code placed behind glass may fail because of reflections.',
          ],
        },
        {
          heading: 'Dynamic codes and privacy',
          paragraphs: [
            'A dynamic QR code points at a short URL that redirects. That makes the destination editable and lets the operator count scans, but it also inserts a third party between the scanner and the destination. For internal documents or sensitive links, a static code generated locally is the safer choice.',
            'Test every code with more than one phone and app before committing to print. Scanner implementations differ, and a code that works in one app can fail in another if the margin or contrast is marginal.',
          ],
        },
      ],
      takeaway:
        'Shorten the payload, choose redundancy to match the environment, and size the code for the scanning distance. Leave the quiet zone intact and test on real phones.',
      sources: [
        {
          label: 'Denso Wave, Information capacity and versions of QR Code',
          url: 'https://www.qrcode.com/en/about/version.html',
          note: 'Version sizes and byte-mode capacities for each error correction level.',
        },
        {
          label: 'Denso Wave, QR Code error correction',
          url: 'https://www.qrcode.com/en/about/error_correction.html',
          note: 'Explains the four correction levels and the codeword recovery capacity.',
        },
        {
          label: 'RFC 9285, The Base45 Data Encoding',
          url: 'https://www.rfc-editor.org/rfc/rfc9285',
          note: 'A compact text encoding designed for QR codes, more space-efficient than Base64.',
        },
      ],
      relatedGuides: ['username-conventions', 'url-encoding-explained', 'base64-is-not-encryption'],
    },
  },

  'username-generator': {
    seoTitle: 'Username Generator: Handles & Gamer Tags',
    metaDescription:
      'Generate readable usernames in camel, snake, kebab or dot style, with optional digits or leetspeak and configurable length. Copy a whole batch at once.',
    keywords: [
      'username generator',
      'handle generator',
      'gamer tag generator',
      'cool usernames',
      'random username',
      'username ideas',
      'nickname generator',
      'available username',
    ],
    sections: [
      {
        heading: 'Readable beats random',
        paragraphs: [
          'A username is spoken aloud, typed on a phone keyboard and remembered after one encounter. Combinations of a familiar adjective and a concrete noun score better on all three than strings of random characters, which is why most generator output reads like a handle rather than a hash.',
          'The style options exist because platforms disagree. CamelCase suits developer accounts, kebab-case reads well in URLs, snake_case fits older forums, and dot notation is common in enterprise directories. Pick one style and use it consistently across services so people can find you.',
        ],
      },
      {
        heading: 'Digits, leetspeak and length limits',
        paragraphs: [
          'Appending a year or a short number helps when the plain combination is taken, but long digit strings look like bot accounts and are harder to dictate. If a number is required, two or three digits is usually enough and easier to remember than four.',
          'Leetspeak substitutions such as 0 for o or 3 for e were a 2000s convention and now often read as dated. They still help with availability on gaming platforms, but they hurt readability everywhere else.',
        ],
      },
      {
        heading: 'Checking availability and safety',
        paragraphs: [
          'Generated names are not reserved. Before committing, check the platform and a handle-lookup service, and consider whether the name could be misread as an impersonation of a brand or a public figure. Names that include a company trademark can cause problems later, especially on professional networks.',
          'Avoid anything that encodes personal information such as a birth year combined with a full name, a location or a job title. Usernames are public by default and are frequently reused across sites, which makes them a useful pivot for anyone researching you.',
          ],
        },
    ],
    faq: [
      {
        q: 'Are these usernames guaranteed to be available?',
        a: 'No. The generator produces ideas; availability depends on the platform. Check the name on the service you plan to use before relying on it.',
      },
      {
        q: 'What is the best username style?',
        a: 'Lowercase words separated by dots or hyphens read well and are easy to type. CamelCase helps with readability inside code and developer profiles.',
      },
      {
        q: 'Should I use the same username everywhere?',
        a: 'It makes you easy to find, which is good for a professional profile and bad for privacy. Consider a distinct handle for sensitive or anonymous accounts.',
      },
      {
        q: 'Does the tool check trademarks?',
        a: 'No. Avoid names that match an existing brand, especially on commercial platforms, and check before you invest in an account or a domain.',
      },
    ],
    guide: {
      slug: 'username-conventions',
      title: 'Username conventions: readability, availability and privacy',
      seoTitle: 'Username Conventions: Readability, Availability & Privacy',
      description:
        'How to choose a handle that is easy to say, type and remember, while avoiding names that are taken, trademarked or over-shared.',
      keywords: [
        'username conventions',
        'how to choose a username',
        'handle naming',
        'username privacy',
        'gamer tag ideas',
      ],
      datePublished: '2026-11-17',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'A username is a small piece of branding with long consequences. It follows you across comments, commits, invoices and support tickets, and it is much harder to change than it looks.',
      sections: [
        {
          heading: 'Say it out loud before you commit',
          paragraphs: [
            'The best handles survive being spoken to a colleague over a phone call. Test yours by saying it aloud: ambiguous spellings, silent letters and runs of consonants turn into support tickets. Two dictionary words joined by a separator are almost always clearer than an invented string.',
            'Length matters on mobile keyboards. Anything over about 15 characters gets truncated in interfaces and is tedious to type on a phone. Shorter also means more likely to be taken, so have a fallback pattern ready.',
          ],
        },
        {
          heading: 'Separators and casing',
          paragraphs: [
            'Hyphens read well in URLs and are safe on most platforms. Underscores are common in technical communities but disappear under some link styling. Dots are popular in enterprise directories and on some social platforms, where they can also be confused with subdomains.',
            'Many platforms treat usernames case-insensitively, so CamelCase is a display choice rather than a uniqueness trick. Do not rely on casing to distinguish two accounts.',
          ],
          table: {
            caption: 'Username styles on the same two words',
            columns: ['Style', 'Example', 'Good for', 'Watch out for'],
            rows: [
              ['kebab-case', 'dev-coder', 'URLs and most platforms', 'Hyphens can be hidden by link styling'],
              ['snake_case', 'dev_coder', 'Technical forums', 'Underscores vanish under link underlines'],
              ['dot.case', 'dev.coder', 'Enterprise directories', 'Dots look like subdomains'],
              ['camelCase', 'devCoder', 'Developer profiles', 'Platforms fold case, so it is only display'],
              ['With digits', 'devcoder42', 'Breaking a tie on gaming platforms', 'Long number strings look automated'],
            ],
          },
        },
        {
          heading: 'Privacy and impersonation',
          paragraphs: [
            'Reusing one handle everywhere makes you easy to find, which is useful professionally and risky personally. If you participate in sensitive communities, keep a separate handle that is not linked to your real name, email or other accounts.',
            'Avoid names that imply an affiliation you do not have, such as a company name or an official-sounding title. Impersonation policies on major platforms are strict, and a name that looks official can get an account suspended.',
          ],
        },
        {
          heading: 'Planning for change',
          paragraphs: [
            'Register the handle you want on the platforms that matter before you start promoting it, and consider the matching domain if you plan to publish. Keep a note of where the handle is used so a future rename can be applied consistently.',
            'If you outgrow a name, change it once and redirect what you can. Frequent renaming fragments your reputation and confuses anyone trying to find your previous work.',
          ],
          example: {
            title: 'Worked example: turn a display name into a safe handle',
            code: {
              label: 'JavaScript',
              text: `encodeURIComponent('café_dev')
// 'caf%C3%A9_dev'`,
            },
            steps: [
              'Start with two common words, not a personal name. Dev Coder becomes lowercase dev-coder: 9 characters, one separator, no digits.',
              'Check case folding. Most platforms treat DevCoder and devcoder as the same name, so casing cannot make a taken handle available.',
              'Check how the handle looks in a URL. The handle café_dev is 8 characters, but encodeURIComponent turns it into caf%C3%A9_dev, which is 13 characters.',
              'Remove personal data before checking availability. A handle that includes a birth year, employer or location is easy to pivot to the same person elsewhere.',
            ],
            result:
              'dev-coder is 9 characters, lowercase, URL-safe and contains no personal data. Check availability and trademarks before you build an account around it.',
          },
        },
      ],
      takeaway:
        'Pick two clear words, one separator and no personal data. Check availability and trademarks early, then keep the same handle on the platforms that matter.',
      sources: [
        {
          label: 'RFC 8265, Preparation, Enforcement, and Comparison of Internationalized Strings Representing Usernames and Passwords',
          url: 'https://www.rfc-editor.org/rfc/rfc8265',
          note: 'PRECIS rules for usernames, including case mapping and Unicode normalisation.',
        },
        {
          label: 'OWASP Authentication Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
          note: 'Account policy guidance, including user IDs and login errors.',
        },
        {
          label: 'NIST SP 800-63B-4, Digital Identity Guidelines: Authentication and Lifecycle Management',
          url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
          note: 'Guidance on identifiers and authenticator policy.',
        },
        {
          label: 'OWASP Credential Stuffing Prevention Cheat Sheet',
          url: 'https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html',
          note: 'Why a reused handle and password links accounts across services.',
        },
      ],
      relatedGuides: ['qr-code-error-correction', 'password-entropy-guide', 'url-encoding-explained'],
    },
  },
}
