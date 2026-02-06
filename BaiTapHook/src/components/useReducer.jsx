import React, { useReducer } from 'react'
import '../App.css'

/**
 * Tại sao dùng useReducer:
 * - Form có nhiều fields và logic validation liên quan.
 * - Các action (thay đổi field, validate, reset) được tập trung
 *   và dễ theo dõi thông qua reducer function.
 * - State được quản lý toàn diện (values + errors + status).
 */

// Reducer function: xử lý tất cả logic cập nhật state
const formReducer = (state, action) => {
  switch (action.type) {
    // Cập nhật field tên
    case 'SET_NAME':
      return {
        ...state,
        name: action.payload,
        errors: { ...state.errors, name: '' }
      }
    
    // Cập nhật field email
    case 'SET_EMAIL':
      return {
        ...state,
        email: action.payload,
        errors: { ...state.errors, email: '' }
      }
    
    // Cập nhật field password
    case 'SET_PASSWORD':
      return {
        ...state,
        password: action.payload,
        errors: { ...state.errors, password: '' }
      }
    
    // Cập nhật field xác nhận password
    case 'SET_CONFIRM_PASSWORD':
      return {
        ...state,
        confirmPassword: action.payload,
        errors: { ...state.errors, confirmPassword: '' }
      }
    
    // Validate toàn bộ form
    case 'VALIDATE':
      return {
        ...state,
        errors: action.payload
      }
    
    // Đặt status thành success
    case 'SET_SUCCESS':
      return {
        ...state,
        isSubmitted: true
      }
    
    // Reset form về trạng thái ban đầu
    case 'RESET':
      return {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        errors: { name: '', email: '', password: '', confirmPassword: '' },
        isSubmitted: false
      }
    
    default:
      return state
  }
}

// State ban đầu
const initialState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  errors: { name: '', email: '', password: '', confirmPassword: '' },
  isSubmitted: false
}

export default function UseReducerComponent() {
  // Sử dụng useReducer: [state, dispatch]
  const [state, dispatch] = useReducer(formReducer, initialState)

  // Hàm kiểm tra hợp lệ của email
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Hàm validate form
  const validateForm = () => {
    const newErrors = {}

    // Kiểm tra tên
    if (!state.name.trim()) {
      newErrors.name = 'Tên không được để trống'
    } else if (state.name.trim().length < 3) {
      newErrors.name = 'Tên phải có ít nhất 3 ký tự'
    }

    // Kiểm tra email
    if (!state.email.trim()) {
      newErrors.email = 'Email không được để trống'
    } else if (!isValidEmail(state.email)) {
      newErrors.email = 'Email không hợp lệ'
    }

    // Kiểm tra password
    if (!state.password) {
      newErrors.password = 'Password không được để trống'
    } else if (state.password.length < 6) {
      newErrors.password = 'Password phải có ít nhất 6 ký tự'
    }

    // Kiểm tra confirm password
    if (!state.confirmPassword) {
      newErrors.confirmPassword = 'Vui lòng xác nhận password'
    } else if (state.password !== state.confirmPassword) {
      newErrors.confirmPassword = 'Password không khớp'
    }

    return newErrors
  }

  // Hàm xử lý khi nhấn nút Đăng Ký
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate form
    const newErrors = validateForm()
    
    // Nếu có lỗi, hiển thị lỗi
    if (Object.keys(newErrors).length > 0) {
      dispatch({ type: 'VALIDATE', payload: newErrors })
      return
    }

    // Nếu hợp lệ, hiển thị thành công
    dispatch({ type: 'SET_SUCCESS' })
    
    // Log thông tin (tùy chọn)
    console.log('Đăng ký thành công!')
    console.log('Tên:', state.name)
    console.log('Email:', state.email)
  }

  // Hàm xử lý reset form
  const handleReset = () => {
    dispatch({ type: 'RESET' })
  }

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <h1>Đăng Ký (sử dụng useReducer)</h1>

      {/* Form đăng ký */}
      <form onSubmit={handleSubmit}>
        {/* Field: Tên */}
        <div className="form-group">
          <label>Tên:</label>
          <input
            type="text"
            value={state.name}
            onChange={(e) => dispatch({ type: 'SET_NAME', payload: e.target.value })}
            placeholder="Nhập tên của bạn"
            className={state.errors.name ? 'input-error' : ''}
          />
          {state.errors.name && <span className="error-text">{state.errors.name}</span>}
        </div>

        {/* Field: Email */}
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={state.email}
            onChange={(e) => dispatch({ type: 'SET_EMAIL', payload: e.target.value })}
            placeholder="Nhập email"
            className={state.errors.email ? 'input-error' : ''}
          />
          {state.errors.email && <span className="error-text">{state.errors.email}</span>}
        </div>

        {/* Field: Password */}
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={state.password}
            onChange={(e) => dispatch({ type: 'SET_PASSWORD', payload: e.target.value })}
            placeholder="Nhập password"
            className={state.errors.password ? 'input-error' : ''}
          />
          {state.errors.password && <span className="error-text">{state.errors.password}</span>}
        </div>

        {/* Field: Xác nhận Password */}
        <div className="form-group">
          <label>Xác nhận Password:</label>
          <input
            type="password"
            value={state.confirmPassword}
            onChange={(e) => dispatch({ type: 'SET_CONFIRM_PASSWORD', payload: e.target.value })}
            placeholder="Nhập lại password"
            className={state.errors.confirmPassword ? 'input-error' : ''}
          />
          {state.errors.confirmPassword && <span className="error-text">{state.errors.confirmPassword}</span>}
        </div>

        {/* Nút Đăng Ký */}
        <button type="submit" className="btn">Đăng Ký</button>
      </form>

      {/* Nút Reset */}
      <button onClick={handleReset} className="btn" style={{ marginTop: '0.5rem', backgroundColor: '#999' }}>
        Reset
      </button>

      {/* Hiển thị thông báo thành công */}
      {state.isSubmitted && (
        <div className="result" style={{ marginTop: '1rem', backgroundColor: '#4CAF50' }}>
          <h2>✓ Đăng ký thành công!</h2>
          <p>Chào mừng {state.name}! Email của bạn là: {state.email}</p>
        </div>
      )}
    </div>
  )
}
