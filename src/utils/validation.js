export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateUsername(username) {
  const val = username.trim()
  if (!val) {
    return 'Username is required'
  }
  if (val.length < 3 || val.length > 20) {
    return 'Username must be 3 to 20 characters'
  }
  return ''
}

export function validateEmail(email) {
  const val = email.trim()
  if (!val) {
    return 'Email is required'
  }
  if (!emailRegex.test(val)) {
    return 'Enter a valid email address'
  }
  return ''
}

export function validatePassword(password, isLogin = false) {
  if (!password) {
    return 'Password is required'
  }
  if (!isLogin && password.length < 6) {
    return 'Password must be at least 6 characters'
  }
  return ''
}

export function validateFullName(fullName) {
  const val = fullName.trim()
  if (!val) {
    return 'Full name is required'
  }
  if (val.length < 2) {
    return 'Full name must be at least 2 characters'
  }
  return ''
}
