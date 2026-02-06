import React, { useState, useCallback, useEffect } from 'react'
import '../App.css'

/**
 * Tại sao dùng useCallback:
 * - Khi parent component render lại, nếu không dùng useCallback,
 *   các function sẽ được tạo mới mỗi lần.
 * - Nếu child component dùng React.memo, nó sẽ nhận ra function
 *   "khác" và render lại không cần thiết.
 * - useCallback giữ reference của function không đổi (trừ khi dependency thay đổi),
 *   nên child component không render lại.
 */

/**
 * CounterButton - Component con
 * Nhận callback từ parent thông qua props.
 * Dùng React.memo để tránh render lại nếu props không đổi.
 */
const CounterButton = React.memo(({ onClick, label, className }) => {
  console.log(`Rendering button: "${label}"`)
  return (
    <button onClick={onClick} className={className}>
      {label}
    </button>
  )
})

CounterButton.displayName = 'CounterButton'

/**
 * Counter Display - Component hiển thị giá trị counter
 */
const CounterDisplay = React.memo(({ count }) => {
  console.log('Rendering counter display')
  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      padding: '1.5rem',
      borderRadius: '8px',
      marginBottom: '1.5rem'
    }}>
      <h2 style={{ margin: '0.5rem 0' }}>Counter: <span style={{ fontSize: '2rem', color: '#FFD700' }}>{count}</span></h2>
      <p style={{ fontSize: '0.9rem', margin: '0.5rem 0', opacity: 0.9 }}>
        (Mở Console để xem khi nào component render)
      </p>
    </div>
  )
})

CounterDisplay.displayName = 'CounterDisplay'

export default function UseCallbackComponent() {
  // State lưu giá trị counter
  const [count, setCount] = useState(0)
  
  // State lưu thông tin thêm (để demo effect của dependency)
  const [info, setInfo] = useState('')

  console.log('UseCallbackComponent rendering...')

  // Log count khi nó thay đổi (chỉ khi bấm + hoặc -)
  useEffect(() => {
    console.log(`Count: ${count}`)
  }, [count])

  /**
   * Hàm xử lý tăng counter
   * useCallback đảm bảo function này chỉ được tạo mới khi count thay đổi
   * Child component nhận function với reference ổn định (khi count không đổi)
   */
  const handleIncrement = useCallback(() => {
    console.log('Increment called!')
    setCount(prevCount => prevCount + 1)
  }, [])  // Dependency array rỗng: function không thay đổi khi re-render

  /**
   * Hàm xử lý giảm counter
   * useCallback đảm bảo function này chỉ được tạo mới khi count thay đổi
   */
  const handleDecrement = useCallback(() => {
    console.log('Decrement called!')
    setCount(prevCount => prevCount - 1)
  }, [])  // Dependency array rỗng: function không thay đổi khi re-render

  /**
   * Hàm reset counter
   */
  const handleReset = useCallback(() => {
    console.log('Reset called!')
    setCount(0)
    setInfo('')
  }, [])

  /**
   * Hàm update info (để demo re-render khi có state khác thay đổi)
   */
  const handleUpdateInfo = useCallback(() => {
    const newInfo = `Updated at ${new Date().toLocaleTimeString()}`
    setInfo(newInfo)
    console.log('Info updated:', newInfo)
  }, [])

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <h1>Counter (sử dụng useCallback)</h1>

      {/* Hiển thị counter */}
      <CounterDisplay count={count} />

      {/* Các nút điều khiển */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        marginBottom: '1rem'
      }}>
        <CounterButton
          onClick={handleDecrement}
          label="➖ -1"
          className="btn"
          style={{ backgroundColor: '#FF6B6B' }}
        />
        <CounterButton
          onClick={handleIncrement}
          label="➕ +1"
          className="btn"
          style={{ backgroundColor: '#51CF66' }}
        />
      </div>

      {/* Nút reset */}
      <CounterButton
        onClick={handleReset}
        label="🔄 Reset"
        className="btn"
        style={{ marginBottom: '1rem', backgroundColor: '#FFD700', color: '#333' }}
      />

      {/* Nút update info */}
      <CounterButton
        onClick={handleUpdateInfo}
        label="ℹ️ Update Info"
        className="btn"
        style={{ marginBottom: '1rem', backgroundColor: '#4ECDC4' }}
      />

      {/* Hiển thị info nếu có */}
      {info && (
        <div className="result" style={{ marginTop: '1rem' }}>
          <h3>📌 Thông tin:</h3>
          <p>{info}</p>
        </div>
      )}

      {/* Hướng dẫn */}
      <div style={{
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        padding: '1rem',
        borderRadius: '6px',
        marginTop: '1rem',
        fontSize: '0.9rem'
      }}>
        <p><strong>💡 Cách hoạt động:</strong></p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
          <li>Khi bấn "+1" hoặc "-1": Counter tăng/giảm, button <strong>KHÔNG</strong> re-render vì function reference không thay đổi (useCallback)</li>
          <li>Khi bấn "Update Info": Parent re-render nhưng button <strong>KHÔNG</strong> re-render (React.memo + useCallback)</li>
          <li>Mở <strong>Console (F12)</strong> để thấy khi nào component render</li>
        </ul>
        <p style={{ marginTop: '1rem', fontStyle: 'italic' }}>
          🔍 So sánh: Nếu bỏ useCallback, bạn sẽ thấy button render lại mỗi khi parent render!
        </p>
      </div>
    </div>
  )
}
