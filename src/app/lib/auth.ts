export function isAdmin(header: string | null) {
  const { ADMIN_USER, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_USER || !ADMIN_PASSWORD) {console.log("Invalid login"); return false};
  return header === `Basic ${btoa(`${ADMIN_USER}:${ADMIN_PASSWORD}`)}`;
}