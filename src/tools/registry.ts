import type { ComponentType } from 'react'
import { Base64Tool } from './Base64Tool'
import { UrlTool } from './UrlTool'
import { JsonTool } from './JsonTool'
import { JwtTool } from './JwtTool'
import { HashTool } from './HashTool'
import { HashIdentifyTool } from './HashIdentifyTool'
import { HmacTool } from './HmacTool'
import { AesTool } from './AesTool'
import { RsaTool } from './RsaTool'
import { PasswordTool } from './PasswordTool'
import { ChecksumTool } from './ChecksumTool'
import { KdfTool } from './KdfTool'
import { IpTool } from './IpTool'
import { UuidTool } from './UuidTool'
import { TimestampTool } from './TimestampTool'
import { QrTool } from './QrTool'
import { UsernameTool } from './UsernameTool'

/**
 * Tools are imported directly so every tool page can be prerendered with its
 * widget markup. This removes the loading placeholder and the layout shift on
 * first paint.
 */
export const toolComponents: Record<string, ComponentType> = {
  base64: Base64Tool,
  'url-encoder': UrlTool,
  'json-formatter': JsonTool,
  'jwt-decoder': JwtTool,
  'hash-generator': HashTool,
  'hash-identifier': HashIdentifyTool,
  'hmac-generator': HmacTool,
  'aes-encryption': AesTool,
  'rsa-key-workbench': RsaTool,
  'password-generator': PasswordTool,
  'checksum-generator': ChecksumTool,
  'key-derivation': KdfTool,
  'ip-calculator': IpTool,
  'uuid-generator': UuidTool,
  'timestamp-converter': TimestampTool,
  'qr-code-generator': QrTool,
  'username-generator': UsernameTool,
}
