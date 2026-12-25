import type { ToolContent } from '../content-types'

export const networkingContent: Record<string, ToolContent> = {
  'ip-calculator': {
    seoTitle: 'IP Subnet Calculator: CIDR, Mask & Host Range',
    metaDescription:
      'Calculate an IPv4 network address, broadcast address, subnet mask and usable host range from any CIDR block. Binary view included. Free and instant.',
    keywords: [
      'ip calculator',
      'subnet calculator',
      'cidr calculator',
      'ipv4 subnet mask',
      'network address calculator',
      'usable hosts',
      'broadcast address',
      'wildcard mask',
    ],
    sections: [
      {
        heading: 'Reading a CIDR block',
        paragraphs: [
          'CIDR notation pairs an address with a prefix length, such as 192.168.10.0/24. The prefix counts the leading bits that identify the network, and the remaining bits identify hosts inside it. A /24 leaves eight host bits, so the block contains 256 addresses, of which the first is the network address and the last is the broadcast address.',
          'The calculator shows the network and broadcast addresses, the dotted-decimal mask, the wildcard mask and the first and last usable host. Those five values answer most day-to-day questions: can this host reach that one, does this address belong in this subnet, and how many addresses do we have left.',
        ],
      },
      {
        heading: 'Special cases: /31 and /32',
        paragraphs: [
          'A /31 contains two addresses, and RFC 3021 allows both to be used on point-to-point links, so the usual network-and-broadcast reservation does not apply. A /32 describes a single host and is common in loopback interfaces and host routes.',
          'Most subnet calculators from a decade ago subtract two from every block and report zero usable addresses for these prefixes. If a tool tells you a /31 has no usable hosts, it is following an older convention and will produce confusing results for modern point-to-point links.',
        ],
      },
      {
        heading: 'Why subnet maths still matters',
        paragraphs: [
          'Cloud networks, VPN tunnels and container overlays all express their address plans in CIDR. Overlapping ranges are the most common cause of routing surprises when two VPCs are peered or when an office VPN collides with a cluster network. Checking a proposed range against the existing plan takes seconds with a calculator and saves hours of debugging.',
          'The binary view is included because prefix boundaries are easier to see in binary. A /26 splits the last octet at 64 addresses, so the ranges land on 0, 64, 128 and 192. Once you can see the boundary, the decimal values stop looking arbitrary.',
        ],
      },
    ],
    faq: [
      {
        q: 'How many usable hosts are in a /24?',
        a: 'A /24 has 256 addresses. The first is the network address and the last is the broadcast address, leaving 254 usable host addresses under the classic convention.',
      },
      {
        q: 'What is a wildcard mask?',
        a: 'A wildcard mask is the bitwise inverse of a subnet mask, used by ACLs and routing protocols. For a /24 the mask is 255.255.255.0 and the wildcard is 0.0.0.255.',
      },
      {
        q: 'Does this tool support IPv6?',
        a: 'It focuses on IPv4 subnet maths. IPv6 addressing uses a different prefix model and is usually handled with a dedicated IPv6 calculator.',
      },
      {
        q: 'Why is my cloud provider rejecting this CIDR?',
        a: 'Subnets often must fit inside the VPC range and have a minimum or maximum size. Check for overlap with existing subnets and reserved ranges before assuming the maths is wrong.',
      },
    ],
    guide: {
      slug: 'cidr-subnetting-guide',
      title: 'CIDR subnetting: a practical guide for real networks',
      seoTitle: 'CIDR Subnetting: A Practical Guide for Real Networks',
      description:
        'How prefix lengths map to host counts, how to split a block without overlaps, and the address-planning mistakes that break VPNs and cloud peering.',
      keywords: [
        'cidr subnetting',
        'subnet mask explained',
        'prefix length',
        'ip address planning',
        'vpc cidr overlap',
      ],
      datePublished: '2026-11-30',
      dateModified: '2026-12-24',
      readMinutes: 8,
      intro:
        'Subnetting is arithmetic plus a plan. Once you can convert a prefix length into a block size and see where the boundaries fall, most network design questions become simple, and most routing accidents become avoidable.',
      sections: [
        {
          heading: 'Prefix length to block size',
          paragraphs: [
            'IPv4 has 32 bits. A prefix length of N fixes the first N bits and leaves 32 minus N bits for host addresses, so the block size is 2 to the power of (32 - N). A /24 gives 256 addresses, /25 gives 128, /26 gives 64 and /30 gives four, which is the classic point-to-point size.',
            'Block boundaries are multiples of the block size. Within a /24, the /26 blocks start at 0, 64, 128 and 192. You can calculate the network address for any host by rounding the octet that crosses the prefix boundary down to the nearest block multiple and setting the remaining octets to zero. That is faster than converting everything to binary.',
          ],
          table: {
            caption: 'IPv4 prefix lengths you will use most',
            columns: ['Prefix', 'Block size', 'Usable hosts (classic)', 'Typical use'],
            rows: [
              ['/24', '256', '254', 'Small LAN or one per application tier'],
              ['/25', '128', '126', 'Half of a /24; two subnets per /24'],
              ['/26', '64', '62', 'Small cloud subnet or department'],
              ['/28', '16', '14', 'Management or transit subnet'],
              ['/30', '4', '2', 'Point-to-point link'],
              ['/31', '2', '2 (RFC 3021)', 'Modern point-to-point link'],
              ['/32', '1', '1', 'Host route or loopback'],
            ],
          },
        },
        {
          heading: 'Planning without overlaps',
          paragraphs: [
            'Write down every range you control before allocating: office LANs, VPN pools, cloud VPCs, container networks and any partner networks you route to. Overlaps between a VPN client pool and a cloud VPC are the classic failure, because traffic destined for the cloud gets routed to the VPN instead.',
            'Reserve blocks by purpose rather than by size alone, and leave gaps for growth. A common pattern is a /16 per environment, subdivided into /20s for application tiers, /24s for management and a small /28 for each point-to-point link.',
          ],
          example: {
            title: 'Worked example: split 10.20.0.0/16 into four /18s',
            steps: [
              'A /16 contains 2^(32-16) = 65,536 addresses. A /18 contains 2^(32-18) = 16,384, so four /18 blocks fill the /16 exactly.',
              'Each boundary is a multiple of 16,384, which is 64 in the third octet. The third octet therefore starts at 0, 64, 128 and 192.',
              'The four subnets are 10.20.0.0/18 (10.20.0.0 to 10.20.63.255), 10.20.64.0/18 (10.20.64.0 to 10.20.127.255), 10.20.128.0/18 (10.20.128.0 to 10.20.191.255) and 10.20.192.0/18 (10.20.192.0 to 10.20.255.255).',
            ],
            result:
              'Host 10.20.130.7 falls in 10.20.128.0/18, because 130 lies between 128 and 191 in the third octet. Round that octet down to the block multiple and set the rest to zero to get the network address.',
          },
        },
        {
          heading: 'Hosts, gateways and reserved addresses',
          paragraphs: [
            'In a classic subnet, the first address is the network identifier and the last is the broadcast. Cloud providers also reserve a few addresses per subnet for the gateway, DNS and future use, so the usable count is lower than the arithmetic suggests. Check the provider documentation before sizing a subnet for a fixed number of instances.',
            'Modern point-to-point links can use /31, which allows both addresses to be assigned. Loopback and host routes use /32. Using the right prefix for the job avoids wasting addresses and avoids confusing colleagues who still expect the old subtract-two rule.',
          ],
          example: {
            title: 'Worked example: find the subnet for 192.168.10.70/26',
            steps: [
              'A /26 leaves 6 host bits, so the block size is 64. In 192.168.10.0/24 the /26 boundaries are 192.168.10.0, 192.168.10.64, 192.168.10.128 and 192.168.10.192.',
              '70 falls between 64 and 127, so the host is in 192.168.10.64/26. The network address is 192.168.10.64 and the broadcast address is 192.168.10.127.',
              'Usable addresses are 192.168.10.65 to 192.168.10.126. Cloud providers reserve additional addresses in each subnet, so check their documentation before sizing.',
            ],
            result:
              '192.168.10.70/26 belongs to 192.168.10.64/26, which covers 192.168.10.64 to 192.168.10.127.',
          },
        },
        {
          heading: 'Checking your work',
          paragraphs: [
            'After calculating, test with real traffic: ping the gateway, traceroute to a host in another subnet and confirm the route table matches your plan. For cloud networks, check the route table and security groups, since a correct subnet with a missing route still fails.',
            'Keep the plan in version control as code or as a table. Address plans drift when they live only in someone’s memory, and a stale plan is worse than no plan because it inspires false confidence.',
          ],
        },
      ],
      takeaway:
        'Convert prefixes to block sizes, allocate on boundaries, and reserve address space deliberately. Most subnet incidents are overlaps, not arithmetic errors.',
      sources: [
        {
          label: 'RFC 4632, Classless Inter-domain Routing (CIDR)',
          url: 'https://www.rfc-editor.org/rfc/rfc4632',
          note: 'Prefix notation and address allocation rules.',
        },
        {
          label: 'RFC 1918, Address Allocation for Private Internets',
          url: 'https://www.rfc-editor.org/rfc/rfc1918',
          note: 'Reserves 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.',
        },
        {
          label: 'RFC 3021, Using 31-Bit Prefixes on IPv4 Point-to-Point Links',
          url: 'https://www.rfc-editor.org/rfc/rfc3021',
          note: 'Allows /31 on point-to-point links.',
        },
        {
          label: 'AWS VPC subnet sizing',
          url: 'https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html',
          note: 'Example of the addresses a cloud provider reserves in each subnet.',
        },
      ],
      relatedGuides: ['unix-timestamp-guide', 'uuid-versions-explained', 'sha-256-vs-sha-1'],
    },
  },

  'uuid-generator': {
    seoTitle: 'UUID v4 Generator: Bulk Random UUIDs Online',
    metaDescription:
      'Generate cryptographically random UUID v4 identifiers in bulk, in uppercase, without hyphens or in braced format, and validate an existing UUID value.',
    keywords: [
      'uuid generator',
      'uuid v4',
      'guid generator',
      'generate uuid online',
      'random uuid',
      'bulk uuid',
      'uuid validator',
      'unique identifier generator',
    ],
    sections: [
      {
        heading: 'Why version 4 is the default choice',
        paragraphs: [
          'A UUID v4 is 122 random bits with six fixed bits that mark the version and variant. Because the value is random rather than sequential, identifiers can be generated independently on any machine without coordination, and they do not leak record counts or creation order the way auto-incrementing integers do.',
          'The collision probability is negligible for any realistic system. You would need to generate billions of identifiers per second for decades before a collision became likely, which is why databases and APIs happily accept v4 values from clients.',
        ],
      },
      {
        heading: 'Random identifiers versus sortable identifiers',
        paragraphs: [
          'Random UUIDs scatter across an index, which can hurt write performance on B-tree primary keys at high volume. Sequential identifiers such as UUID v7 or ULIDs embed a timestamp and sort approximately by creation time, giving better locality while staying globally unique. Choose based on whether your database cares about insert order.',
          'Never use Math.random to build an identifier. The generator here uses crypto.randomUUID where available and falls back to crypto.getRandomValues, so the value is suitable for session identifiers, idempotency keys and correlation IDs.',
        ],
      },
      {
        heading: 'Formatting and validation',
        paragraphs: [
          'The canonical form is 36 characters with hyphens: eight, four, four, four, twelve. Some systems strip hyphens, use uppercase, or wrap the value in braces. All of those are formatting variations around the same 128 bits, so pick one and be consistent within a system.',
          'The validator checks length, hyphen placement and the version and variant nibbles. A string that looks like a UUID but has version 0 or an invalid variant is not a valid RFC 4122 identifier, even though many parsers accept it anyway.',
        ],
      },
    ],
    faq: [
      {
        q: 'Are these UUIDs truly random?',
        a: 'Yes. Generation uses the browser cryptographic random source. The values are unpredictable and suitable for identifiers, though they are not a substitute for secret tokens with a defined length.',
      },
      {
        q: 'Can two generated UUIDs collide?',
        a: 'In practice, no. The probability with 122 random bits is about one in 5.3 times 10 to the 36 for two values, so collisions are not a practical concern.',
      },
      {
        q: 'Should a database use UUID or an integer key?',
        a: 'UUIDs help with distributed generation and do not expose record counts, but they are larger and less index-friendly. Time-ordered UUID v7 is a good compromise for new systems.',
      },
      {
        q: 'Is a UUID safe to use as an API token?',
        a: 'It has enough randomness to resist guessing, but a dedicated token format with a prefix and a longer random body is easier to scan for in logs and to revoke. Use UUIDs for identity, not for authorization secrets.',
      },
    ],
    guide: {
      slug: 'uuid-versions-explained',
      title: 'UUID versions explained: v4, v7 and when order matters',
      seoTitle: 'UUID Versions Explained: v4, v7 and When Order Matters',
      description:
        'What each UUID version encodes, why random keys hurt some indexes, and how time-ordered identifiers change database performance.',
      keywords: [
        'uuid versions',
        'uuid v4 vs v7',
        'uuid vs ulid',
        'time ordered uuid',
        'database uuid primary key',
      ],
      datePublished: '2026-12-01',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'A UUID looks like a random string, but the version nibble tells you how it was built. That difference decides whether your identifiers sort by time, whether they leak information, and how they behave as a primary key.',
      sections: [
        {
          heading: 'What the version bits encode',
          paragraphs: [
            'Version 1 combines a timestamp, a clock sequence and a node identifier, which historically was a MAC address. It is time-ordered but leaks hardware identity. Version 4 is entirely random apart from the version and variant bits. Version 5 hashes a namespace and a name with SHA-1, producing the same identifier for the same input, which is useful for deterministic IDs.',
            'Version 7, standardised more recently, puts a 48-bit Unix millisecond timestamp at the front and fills the rest with randomness. It sorts by creation time, works well as a database key and does not expose a MAC address.',
          ],
          table: {
            caption: 'UUID versions compared',
            columns: ['Version', 'Built from', 'Sorts by time', 'Main caution'],
            rows: [
              ['v1', 'Timestamp, clock sequence, node ID', 'Yes', 'May expose a MAC address'],
              ['v3', 'MD5 of namespace and name', 'No', 'MD5 is weak; use v5 instead'],
              ['v4', '122 random bits', 'No', 'Random inserts split B-tree pages at scale'],
              ['v5', 'SHA-1 of namespace and name', 'No', 'Deterministic, so not secret'],
              ['v7', '48-bit Unix millisecond timestamp plus randomness', 'Yes', 'Leaks creation time'],
            ],
          },
          example: {
            title: 'Worked example: derive a version 5 UUID for a domain name',
            code: {
              label: 'Node.js',
              text: `const crypto = require('node:crypto')

const namespace = Buffer.from('6ba7b8109dad11d180b400c04fd430c8', 'hex') // DNS
const name = Buffer.from('www.example.com')
const hash = crypto.createHash('sha1').update(Buffer.concat([namespace, name])).digest()

const bytes = Buffer.from(hash.subarray(0, 16))
bytes[6] = (bytes[6] & 0x0f) | 0x50 // version 5
bytes[8] = (bytes[8] & 0x3f) | 0x80 // RFC variant
const hex = bytes.toString('hex')
console.log([hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-'))`,
            },
            steps: [
              'Take the DNS namespace UUID 6ba7b810-9dad-11d1-80b4-00c04fd430c8 as 16 raw bytes, then append the UTF-8 name www.example.com.',
              'Hash the combined bytes with SHA-1, keep the first 16 bytes, set the version nibble to 5 and set the variant bits to the RFC value.',
              'The result is 2ed6657d-e927-568b-95e1-2665a8aea6a2. Running it again gives the same value, and changing the name to www.example.org gives a different value.',
              'The 8-4-4-4-12 format is only presentation. The version and variant nibbles carry meaning, which is why a validator can reject a string that looks like a UUID but has version 0.',
            ],
            result:
              'Version 5 is the same input, same namespace, same UUID. That is useful for deterministic IDs and unsuitable for anything secret.',
          },
        },
        {
          heading: 'Index locality is the real trade-off',
          paragraphs: [
            'A B-tree index stores keys in sorted order. Random UUIDs insert at random positions, causing page splits and cache misses once the index no longer fits in memory. Time-ordered identifiers append near the end, which is much friendlier to the same structure.',
            'At small scale this does not matter. At millions of rows per day it can dominate write latency, which is why several databases now offer built-in UUID v7 generation and why ULIDs became popular in the same niche.',
          ],
        },
        {
          heading: 'Choosing deliberately',
          paragraphs: [
            'Use v4 when you need simple, unpredictable, coordination-free identifiers and write volume is modest. Use v7 or ULID when the identifier is a primary key under heavy insert load or when you want natural chronological ordering. Use v5 only for deterministic derivation, never for security-sensitive values.',
            'Whatever you choose, document it. Mixed identifier formats in one system cause subtle bugs in sorting, sharding and API validation, and they are painful to fix after data exists.',
          ],
        },
      ],
      takeaway:
        'UUID v4 is the safe default, v7 is better for high-write primary keys, and v5 is for deterministic IDs only. Match the identifier to how the database stores it.',
      sources: [
        {
          label: 'RFC 9562, Universally Unique IDentifiers (UUIDs)',
          url: 'https://www.rfc-editor.org/rfc/rfc9562',
          note: 'Current standard for UUID v1, v3, v4, v5, v6, v7 and v8, with test vectors.',
        },
        {
          label: 'RFC 4122, A Universally Unique IDentifier (UUID) URN Namespace',
          url: 'https://www.rfc-editor.org/rfc/rfc4122',
          note: 'The earlier UUID specification, still referenced by many older systems.',
        },
        {
          label: 'ULID Specification',
          url: 'https://github.com/ulid/spec',
          note: 'A 128-bit time-ordered alternative in the same niche as UUID v7.',
        },
      ],
      relatedGuides: ['unix-timestamp-guide', 'cidr-subnetting-guide', 'password-entropy-guide'],
    },
  },

  'timestamp-converter': {
    seoTitle: 'Unix Timestamp Converter: Epoch to Date & Back',
    metaDescription:
      'Convert Unix timestamps to ISO 8601, UTC and local dates, or turn a date into epoch seconds or milliseconds. Handles seconds, milliseconds and microseconds.',
    keywords: [
      'unix timestamp converter',
      'epoch converter',
      'timestamp to date',
      'date to timestamp',
      'iso 8601 converter',
      'unix time online',
      'milliseconds timestamp',
      'utc converter',
    ],
    sections: [
      {
        heading: 'Seconds, milliseconds and microseconds',
        paragraphs: [
          'Unix time counts from 1 January 1970 UTC. Most databases and APIs store seconds, JavaScript uses milliseconds, and some logging systems emit microseconds or nanoseconds. The ten-digit, thirteen-digit and sixteen-digit ranges are distinguishable by magnitude, which is why a converter can usually guess the unit.',
          'Guessing is convenient but not always safe. A date far in the future can produce a timestamp that looks like milliseconds when it is seconds. When precision matters, pin the unit explicitly and check the resulting year before using the value.',
        ],
      },
      {
        heading: 'Why UTC is the only safe storage format',
        paragraphs: [
          'Store timestamps in UTC and convert for display. Daylight saving transitions create ambiguous local times, and a server in a different zone will read a naive local timestamp differently than you intended. ISO 8601 with an explicit offset, such as 2026-12-02T09:30:00Z, removes the ambiguity.',
          'This converter shows UTC and local output side by side so you can compare a server value with your own clock. The local value uses your browser time zone, which is also what a user would see.',
        ],
      },
      {
        heading: 'Common timestamp bugs',
        paragraphs: [
          'The most frequent bug is a factor-of-1000 error: passing seconds where milliseconds are expected produces a date in 1970. The second most frequent is timezone drift from constructing a date without an offset. Both are easy to spot when you can see the human-readable result next to the raw number.',
          'Another is the year 2038 problem, where 32-bit signed storage overflows. Systems that still store Unix time in an int32 will need migration before January 2038, and some embedded devices are already close to that boundary.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is Unix time the same as UTC?',
        a: 'Unix time is a count of seconds since the epoch, and it is defined independently of time zones. It is usually displayed in UTC, and leap seconds are not counted.',
      },
      {
        q: 'Why is my timestamp off by hours?',
        a: 'The value was probably created from a local date without an explicit offset, or parsed as local time by a library. Store and parse with an explicit UTC offset.',
      },
      {
        q: 'How do I get the current timestamp?',
        a: 'In JavaScript, Math.floor(Date.now() / 1000) gives seconds. The converter also shows the live current time with a copy button.',
      },
      {
        q: 'Can this handle dates before 1970?',
        a: 'Yes. Unix timestamps before the epoch are negative numbers, and the converter displays the corresponding date correctly.',
      },
    ],
    guide: {
      slug: 'unix-timestamp-guide',
      title: 'Unix timestamps: seconds, milliseconds and timezone traps',
      seoTitle: 'Unix Timestamps: Seconds, Milliseconds & Timezone Traps',
      description:
        'A short guide to epoch time, unit confusion, ISO 8601 formatting and the timezone mistakes that cause production incidents.',
      keywords: [
        'unix timestamp',
        'epoch time',
        'timestamp seconds vs milliseconds',
        'iso 8601 format',
        'timezone bug',
      ],
      datePublished: '2026-12-02',
      dateModified: '2026-12-24',
      readMinutes: 7,
      intro:
        'A Unix timestamp is one number, which is why it is so useful and so easy to misuse. Unit confusion and timezone assumptions account for most date bugs in production, and both are avoidable with a consistent convention.',
      sections: [
        {
          heading: 'One number, several units',
          paragraphs: [
            'The classic Unix timestamp counts whole seconds since 1970-01-01T00:00:00Z. Milliseconds arrived with JavaScript, which uses them for Date, and microseconds appear in high-resolution logging. Multiplying or dividing by 1000 is trivial, remembering which unit is in play is not.',
            'A practical convention is to name the field with its unit: created_at_seconds or created_at_ms. It looks verbose until the first incident, when the alternative is inspecting ten-digit versus thirteen-digit values at two in the morning.',
          ],
          table: {
            caption: 'Unix timestamp units for 2026-12-02T09:30:00Z',
            columns: ['Unit', 'Value', 'Digits', 'Used by'],
            rows: [
              ['Seconds', '1796203800', '10', 'Unix time_t, JWT exp, databases'],
              ['Milliseconds', '1796203800000', '13', 'JavaScript Date, Java System.currentTimeMillis'],
              ['Microseconds', '1796203800000000', '16', 'High-resolution logs, some databases'],
              ['Nanoseconds', '1796203800000000000', '19', 'Linux clock_gettime, Go time'],
            ],
          },
        },
        {
          heading: 'ISO 8601 for anything humans read',
          paragraphs: [
            'Epoch time is ideal for storage and arithmetic, but it is unreadable in logs and APIs. ISO 8601 with an explicit Z or offset is unambiguous, sorts lexicographically when normalised, and is understood by every language. Use 2026-12-02T09:30:00Z rather than 2026-12-02 09:30:00.',
            'When parsing, require an offset. A library that treats a missing offset as local time will produce different results on a developer laptop and a UTC server, which is how date bugs escape testing.',
          ],
        },
        {
          heading: 'Leap seconds, 2038 and monotonic clocks',
          paragraphs: [
            'Unix time ignores leap seconds, so it is not strictly a count of elapsed SI seconds. For measuring durations, use a monotonic clock such as performance.now or a language equivalent, never wall-clock time, because adjustments can move it backwards.',
            'The year 2038 problem affects systems that store seconds in a signed 32-bit integer. Audit embedded devices and older databases before the boundary approaches, and prefer 64-bit storage everywhere.',
          ],
          example: {
            title: 'Worked example: convert 1796203800 and watch the units',
            code: {
              label: 'Node.js',
              text: `const seconds = 1796203800

console.log(new Date(seconds * 1000).toISOString())
// 2026-12-02T09:30:00.000Z

console.log(new Date(seconds).toISOString())
// 1970-01-21T18:56:43.800Z

console.log(new Date(2147483647 * 1000).toISOString())
// 2038-01-19T03:14:07.000Z`,
            },
            steps: [
              'Multiplying 1796203800 by 1000 gives the milliseconds that JavaScript Date expects, so the output is 2026-12-02T09:30:00.000Z.',
              'Passing the seconds value directly treats it as milliseconds, which lands on 1970-01-21T18:56:43.800Z. That is the classic factor-of-1000 bug.',
              'The largest signed 32-bit timestamp is 2147483647, which is 2038-01-19T03:14:07Z. One second later, 2147483648, overflows a signed 32-bit integer.',
              'Write timestamps in ISO 8601 with an explicit offset, such as 2026-12-02T09:30:00Z, and name stored fields created_at_seconds or created_at_ms.',
            ],
            result:
              '1796203800 seconds is 2026-12-02T09:30:00Z. Always check the unit before you multiply or divide by 1000.',
          },
        },
      ],
      takeaway:
        'Store seconds or milliseconds with the unit in the field name, format human output as ISO 8601 with an offset, and measure durations with a monotonic clock.',
      sources: [
        {
          label: 'RFC 3339, Date and Time on the Internet: Timestamps',
          url: 'https://www.rfc-editor.org/rfc/rfc3339',
          note: 'ISO 8601 timestamps with an explicit offset, such as 2026-12-02T09:30:00Z.',
        },
        {
          label: 'POSIX Base Definitions, Section 4.16: Seconds Since the Epoch',
          url: 'https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html',
          note: 'Defines Unix time and its treatment of leap seconds.',
        },
        {
          label: 'NIST Time and Frequency Division',
          url: 'https://www.nist.gov/pml/time-and-frequency-division',
          note: 'Explains UTC, leap seconds and time scales.',
        },
      ],
      relatedGuides: ['uuid-versions-explained', 'cidr-subnetting-guide', 'json-validation-guide'],
    },
  },
}
