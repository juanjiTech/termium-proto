/* eslint-disable */
// @ts-nocheck
/*
* This file is a generated Typescript file for GRPC Gateway, DO NOT MODIFY
*/

import * as SyncV1Audit from "./audit.pb"
import * as SyncV1Port_forward from "./port_forward.pb"

export enum HostProtocol {
  HOST_PROTOCOL_UNSPECIFIED = "HOST_PROTOCOL_UNSPECIFIED",
  HOST_PROTOCOL_SSH = "HOST_PROTOCOL_SSH",
  HOST_PROTOCOL_TELNET = "HOST_PROTOCOL_TELNET",
  HOST_PROTOCOL_VNC = "HOST_PROTOCOL_VNC",
  HOST_PROTOCOL_RDP = "HOST_PROTOCOL_RDP",
}

export enum ProxyMode {
  PROXY_MODE_UNSPECIFIED = "PROXY_MODE_UNSPECIFIED",
  PROXY_MODE_INHERIT = "PROXY_MODE_INHERIT",
  PROXY_MODE_DIRECT = "PROXY_MODE_DIRECT",
  PROXY_MODE_CUSTOM = "PROXY_MODE_CUSTOM",
}

export type SshKeyBody = {
  label?: string
  privateKey?: string
  publicKey?: string
  certificate?: string
  passphrase?: string
}

export type IdentityBody = {
  label?: string
  username?: string
  password?: string
  keyId?: string
}

export type KnownHostBody = {
  address?: string
  publicKey?: string
}

export type HostAddress = {
  address?: string
  port?: string
  proxyMode?: ProxyMode
  proxyHostIds?: string[]
}

export type HostBody = {
  label?: string
  tags?: string[]
  address?: string
  port?: string
  charset?: string
  username?: string
  password?: string
  keyId?: string
  identityId?: string
  proxyHostIds?: string[]
  forwardAgent?: boolean
  protocol?: HostProtocol
  osType?: string
  icon?: string
  sortOrder?: string
  addrs?: HostAddress[]
  connectTimeoutSec?: string
}

export type PortForwardBody = {
  label?: string
  type?: SyncV1Port_forward.PortForwardType
  bindAddress?: string
  bindPort?: number
  targetHost?: string
  targetPort?: number
  chainHostIds?: string[]
  autoStart?: boolean
}

export type SnippetBody = {
  name?: string
  script?: string
  package?: string[]
  sortOrder?: string
}

export type ClusterBody = {
  label?: string
  tags?: string[]
  kubeconfig?: string
  context?: string
  proxyHostIds?: string[]
  auditPolicyOverride?: SyncV1Audit.AuditPolicyOverride
  sortOrder?: string
}

export type TeamAuditPolicyBody = {
  policy?: SyncV1Audit.AuditPolicy
}

export type GroupBody = {
  label?: string
  memberInnerIds?: string[]
  sortOrder?: string
}