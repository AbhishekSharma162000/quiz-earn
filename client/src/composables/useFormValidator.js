import { reactive } from 'vue'
import {
  validateEmail,
  validatePassword,
  validatePhone,
  validateName,
} from '@/utils/validators'

export default function useFormValidator(fields = []) {
  const errors = reactive({})

  const validateField = (field, value) => {
    let error = ''
    switch (field) {
      case 'email':
        error = validateEmail(value)
        break
      case 'password':
        error = validatePassword(value)
        break
      case 'phone':
        error = validatePhone(value)
        break
      case 'name':
        error = validateName(value)
        break
      default:
        error = ''
    }

    errors[field] = error
    return !error
  }

  const validateForm = (form) => {
    let isValid = true
    fields.forEach((field) => {
      const value = form[field].value || form[field] // supports ref() or raw values
      const valid = validateField(field, value)
      if (!valid) isValid = false
    })
    return isValid
  }

  const resetErrors = () => {
    fields.forEach((field) => {
      errors[field] = ''
    })
  }

  return {
    errors,
    validateForm,
    validateField,
    resetErrors,
  }
}