export type AdminUserSearchFields = {
  full_name: string
  username: string
  email: string
}

export function matchesAdminUserSearch(
  user: AdminUserSearchFields,
  query: string,
): boolean {
  const search = query.trim().toLocaleLowerCase()
  if (!search) return true

  const usernameSearch = search.startsWith('@') ? search.slice(1) : search
  if (search === '@') return false

  return user.full_name.toLocaleLowerCase().includes(search)
    || user.email.toLocaleLowerCase().includes(search)
    || user.username.toLocaleLowerCase().includes(usernameSearch)
}
