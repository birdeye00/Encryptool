import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'

/**
 * Every tool is loaded on demand, so visiting the home page or a guide does not
 * download the hashing, RSA or QR code implementations. Named exports are mapped
 * to the default export shape React.lazy expects.
 */
export const toolComponents: Record<string, LazyExoticComponent<ComponentType>> = {
  base64: lazy(() => import('./Base64Tool').then((m) => ({ default: m.Base64Tool }))),
  'url-encoder': lazy(() => import('./UrlTool').then((m) => ({ default: m.UrlTool }))),
  'json-formatter': lazy(() => import('./JsonTool').then((m) => ({ default: m.JsonTool }))),
  'jwt-decoder': lazy(() => import('./JwtTool').then((m) => ({ default: m.JwtTool }))),
  'hash-generator': lazy(() => import('./HashTool').then((m) => ({ default: m.HashTool }))),
  'hash-identifier': lazy(() => import('./HashIdentifyTool').then((m) => ({ default: m.HashIdentifyTool }))),
  'hmac-generator': lazy(() => import('./HmacTool').then((m) => ({ default: m.HmacTool }))),
  'aes-encryption': lazy(() => import('./AesTool').then((m) => ({ default: m.AesTool }))),
  'rsa-key-workbench': lazy(() => import('./RsaTool').then((m) => ({ default: m.RsaTool }))),
  'password-generator': lazy(() => import('./PasswordTool').then((m) => ({ default: m.PasswordTool }))),
  'checksum-generator': lazy(() => import('./ChecksumTool').then((m) => ({ default: m.ChecksumTool }))),
  'key-derivation': lazy(() => import('./KdfTool').then((m) => ({ default: m.KdfTool }))),
  'ip-calculator': lazy(() => import('./IpTool').then((m) => ({ default: m.IpTool }))),
  'uuid-generator': lazy(() => import('./UuidTool').then((m) => ({ default: m.UuidTool }))),
  'timestamp-converter': lazy(() => import('./TimestampTool').then((m) => ({ default: m.TimestampTool }))),
  'qr-code-generator': lazy(() => import('./QrTool').then((m) => ({ default: m.QrTool }))),
  'username-generator': lazy(() => import('./UsernameTool').then((m) => ({ default: m.UsernameTool }))),
}
