// Le sessioni sono JWT stateless: per poterle revocare ogni token porta la
// `tokenVersion` che l'utente aveva al login, confrontata con quella nel DB.
// I token emessi prima dell'introduzione del campo non ce l'hanno e valgono 0,
// così l'aggiornamento non scollega nessuno fino al primo cambio password.
export function isSessionCurrent(
  tokenVersion: unknown,
  user: { tokenVersion: number } | null
): boolean {
  return user !== null && (tokenVersion ?? 0) === user.tokenVersion;
}
