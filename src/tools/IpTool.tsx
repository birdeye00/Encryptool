import { useMemo, useState } from 'react'
import { Alert, CopyButton, Field, Panel, Stat } from '../components/ui'

type Subnet = {
  address: string
  prefix: number
  netmask: string
  wildcard: string
  network: string
  broadcast: string
  firstHost: string
  lastHost: string
  usableHosts: number
  totalAddresses: number
  cidr: string
  ipClass: string
  scope: string
  binaryAddress: string
  binaryMask: string
}

function ipToNumber(octets: number[]): number {
  return ((octets[0] * 16777216 + octets[1] * 65536 + octets[2] * 256 + octets[3]) >>> 0)
}

function numberToIp(value: number): string {
  return [value >>> 24, (value >>> 16) & 255, (value >>> 8) & 255, value & 255].join('.')
}

function toBinary(value: number): string {
  return [value >>> 24, (value >>> 16) & 255, (value >>> 8) & 255, value & 255]
    .map((octet) => octet.toString(2).padStart(8, '0'))
    .join('.')
}

function classOf(firstOctet: number): string {
  if (firstOctet < 128) return 'A'
  if (firstOctet < 192) return 'B'
  if (firstOctet < 224) return 'C'
  if (firstOctet < 240) return 'D (multicast)'
  return 'E (reserved)'
}

function scopeOf(value: number): string {
  const first = value >>> 24
  const second = (value >>> 16) & 255
  if (first === 10) return 'Private (10.0.0.0/8)'
  if (first === 172 && second >= 16 && second <= 31) return 'Private (172.16.0.0/12)'
  if (first === 192 && second === 168) return 'Private (192.168.0.0/16)'
  if (first === 127) return 'Loopback'
  if (first === 169 && second === 254) return 'Link-local'
  if (first === 100 && second >= 64 && second <= 127) return 'Carrier-grade NAT'
  return 'Public'
}

function calculate(input: string): { subnet: Subnet | null; error: string } {
  const trimmed = input.trim()
  if (!trimmed) return { subnet: null, error: '' }
  const [addressPart, prefixPart] = trimmed.split('/')
  if (!prefixPart) return { subnet: null, error: 'Include a prefix length, for example 192.168.1.0/24.' }

  const octets = addressPart.split('.')
  if (octets.length !== 4 || octets.some((octet) => !/^\d{1,3}$/.test(octet))) {
    return { subnet: null, error: 'Enter a valid IPv4 address with four dot-separated octets.' }
  }
  const numbers = octets.map(Number)
  if (numbers.some((octet) => octet < 0 || octet > 255)) {
    return { subnet: null, error: 'Every IPv4 octet must be between 0 and 255.' }
  }
  const prefix = Number(prefixPart)
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    return { subnet: null, error: 'The prefix length must be a whole number from 0 to 32.' }
  }

  const addressValue = ipToNumber(numbers)
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0
  const wildcard = (~mask) >>> 0
  const networkValue = (addressValue & mask) >>> 0
  const broadcastValue = (networkValue | wildcard) >>> 0
  const totalAddresses = 2 ** (32 - prefix)
  const usableHosts = prefix === 32 ? 1 : prefix === 31 ? 2 : Math.max(0, totalAddresses - 2)
  const firstHostValue = prefix >= 31 ? networkValue : networkValue + 1
  const lastHostValue = prefix >= 31 ? broadcastValue : broadcastValue - 1

  return {
    subnet: {
      address: numberToIp(addressValue),
      prefix,
      netmask: numberToIp(mask),
      wildcard: numberToIp(wildcard),
      network: numberToIp(networkValue),
      broadcast: numberToIp(broadcastValue),
      firstHost: numberToIp(firstHostValue),
      lastHost: numberToIp(lastHostValue),
      usableHosts,
      totalAddresses,
      cidr: `${numberToIp(networkValue)}/${prefix}`,
      ipClass: classOf(numbers[0]),
      scope: scopeOf(addressValue),
      binaryAddress: toBinary(addressValue),
      binaryMask: toBinary(mask),
    },
    error: '',
  }
}

export function IpTool() {
  const [input, setInput] = useState('192.168.1.0/24')
  const { subnet, error } = useMemo(() => calculate(input), [input])

  return (
    <Panel title="IPv4 subnet calculator" icon="globe">
      <Field
        label="IPv4 address with prefix"
        htmlFor="cidr-input"
        hint="Examples: 10.0.0.0/8 · 172.16.32.0/20 · 192.168.1.130/26"
      >
        <input
          id="cidr-input"
          className="input"
          value={input}
          spellCheck={false}
          placeholder="192.168.1.0/24"
          onChange={(event) => setInput(event.target.value)}
        />
      </Field>

      {error ? <Alert tone="error">{error}</Alert> : null}

      {subnet ? (
        <>
          <div className="stat-grid mt-2">
            <Stat label="Network" value={subnet.cidr} />
            <Stat label="Broadcast" value={subnet.broadcast} />
            <Stat label="Netmask" value={subnet.netmask} />
            <Stat label="Wildcard" value={subnet.wildcard} />
            <Stat label="First host" value={subnet.firstHost} />
            <Stat label="Last host" value={subnet.lastHost} />
            <Stat label="Usable hosts" value={subnet.usableHosts.toLocaleString()} />
            <Stat label="Total addresses" value={subnet.totalAddresses.toLocaleString()} />
            <Stat label="Class" value={subnet.ipClass} />
            <Stat label="Scope" value={subnet.scope} />
            <Stat label="Address (binary)" value={subnet.binaryAddress} />
            <Stat label="Mask (binary)" value={subnet.binaryMask} />
          </div>

          <div className="btn-row">
            <CopyButton
              label="Copy summary"
              value={[
                `Address: ${subnet.address}/${subnet.prefix}`,
                `Network: ${subnet.network}`,
                `Broadcast: ${subnet.broadcast}`,
                `Netmask: ${subnet.netmask}`,
                `Wildcard: ${subnet.wildcard}`,
                `Host range: ${subnet.firstHost} to ${subnet.lastHost}`,
                `Usable hosts: ${subnet.usableHosts}`,
              ].join('\n')}
            />
          </div>

          <Alert>
            /31 prefixes are treated as point-to-point links with two usable addresses; /32 is a single
            host. The network and broadcast addresses are excluded everywhere else.
          </Alert>
        </>
      ) : null}
    </Panel>
  )
}
