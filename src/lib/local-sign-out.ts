type LocalSignOutAuth = {
  signOut: (options: { scope: 'local' }) => Promise<{ error: Error | null }>
}

export async function signOutLocally(auth: LocalSignOutAuth): Promise<void> {
  const { error } = await auth.signOut({ scope: 'local' })
  if (error) throw error
}
