export enum IpStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  BLOCKED = 'blocked',
  SUSPICIOUS = 'suspicious',
  EXPIRED = 'expired'
}

export const IP_STATUS_DESCRIPTIONS = {
  [IpStatus.PENDING]: 'IP first seen, not yet approved - Block until admin or user approves',
  [IpStatus.APPROVED]: 'Trusted IP - Allow access',
  [IpStatus.BLOCKED]: 'Known bad IP - Reject immediately',
  [IpStatus.SUSPICIOUS]: 'Detected abnormal activity - Require verification (email, MFA, etc.)',
  [IpStatus.EXPIRED]: 'IP not used for a long time - Ignore or remove automatically'
};
