export function validateEmail(email) {
    if (!email) return 'Email is required'
    const regex = /^\S+@\S+\.\S+$/
    return regex.test(email) ? '' : 'Invalid email'
  }
  
  export function validatePassword(password) {
    if (!password) return 'Password is required'
    return password.length >= 6 ? '' : 'Password must be at least 6 characters'
  }
  
  export function validatePhone(phone) {
    if (!phone) return 'Phone number is required'
    return /^\d{10}$/.test(phone) ? '' : 'Phone number must be exactly 10 digits'
  }
  
  export function validateName(name) {
    if (!name) return 'Name is required'
    return name.length >= 2 ? '' : 'Name must be at least 2 characters'
  }  