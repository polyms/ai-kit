export function customerLabel(name, accountNo) {
  const displayName = name?.trim();
  if (displayName) return displayName;
  if (accountNo) return `Account ${accountNo}`;
  return "";
}
