import React, { useState } from 'react'
import '../App.css'

/**
 * MemoComponent
 * ----------------
 * Component này minh họa cách sử dụng `React.memo` để tránh render lại
 * component con khi parent re-render nhưng props của child không thay đổi.
 *
 * Tại sao dùng React.memo:
 * - Khi parent component re-render (vì state khác thay đổi),
 *   tất cả child component đều bị render lại theo.
 * - React.memo so sánh props cũ vs props mới:
 *   * Nếu giống nhau: KHÔNG render child
 *   * Nếu khác nhau: render child
 * - Điều này giúp tối ưu hóa performance, tránh render lại không cần thiết.
 */

/**
 * StudentCard - Component con hiển thị thông tin học sinh
 * Dùng React.memo để tránh render lại nếu props không đổi
 */
const StudentCard = React.memo(({ id, name, email, age }) => {
  console.log(`🎓 Rendering card for ${name}`)
  
  return (
    <div style={{
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1rem',
      transition: 'all 0.3s ease'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        gap: '1rem',
        alignItems: 'center'
      }}>
        {/* Avatar */}
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: `hsl(${id * 36}, 70%, 60%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '1.5rem',
          color: 'white'
        }}>
          {name.charAt(0)}
        </div>

        {/* Thông tin */}
        <div>
          <h3 style={{ margin: '0 0 0.5rem 0', color: 'white' }}>#{id} {name}</h3>
          <p style={{ margin: '0.25rem 0', fontSize: '0.9rem', opacity: 0.9 }}>
            📧 {email}
          </p>
          <p style={{ margin: '0.25rem 0', fontSize: '0.9rem', opacity: 0.9 }}>
            🎂 {age} tuổi
          </p>
        </div>
      </div>
    </div>
  )
})

StudentCard.displayName = 'StudentCard'

// Danh sách học sinh mẫu (10 người)
const studentsData = [
  { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@email.com', age: 18 },
  { id: 2, name: 'Trần Thị B', email: 'tranthib@email.com', age: 19 },
  { id: 3, name: 'Lê Minh C', email: 'leminc@email.com', age: 17 },
  { id: 4, name: 'Phạm Hồng D', email: 'phamhongd@email.com', age: 18 },
  { id: 5, name: 'Hoàng Văn E', email: 'hoangvane@email.com', age: 20 },
  { id: 6, name: 'Võ Thị F', email: 'vothif@email.com', age: 17 },
  { id: 7, name: 'Bùi Minh G', email: 'buiming@email.com', age: 19 },
  { id: 8, name: 'Đặng Hữu H', email: 'danghuuh@email.com', age: 18 },
  { id: 9, name: 'Nông Thị I', email: 'nongthi@email.com', age: 17 },
  { id: 10, name: 'Đinh Văn K', email: 'dinhvank@email.com', age: 20 }
]

export default function MemoComponent() {
  // State học sinh (không thay đổi)
  const [students] = useState(studentsData)
  
  // State để trigger parent re-render
  const [reRenderCount, setReRenderCount] = useState(0)
  
  // State để hiển thị thông báo
  const [showMessage, setShowMessage] = useState(false)

  console.log(`🔄 MemoComponent rendering... (count: ${reRenderCount})`)

  // Hàm trigger parent re-render (không thay đổi students)
  const handleTriggerReRender = () => {
    setReRenderCount(reRenderCount + 1)
    setShowMessage(true)
    setTimeout(() => setShowMessage(false), 2000)
  }

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <h1>Danh Sách Học Sinh (sử dụng React.memo)</h1>

      {/* Thông tin */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: '1rem',
        borderRadius: '6px',
        marginBottom: '1.5rem'
      }}>
        <p><strong>📊 Số lần parent re-render:</strong> {reRenderCount}</p>
        <p style={{ fontSize: '0.9rem', margin: '0.5rem 0 0 0' }}>
          ✨ Bấn nút dưới để trigger parent re-render. Cards sẽ <strong>KHÔNG</strong> render lại vì props không đổi!
        </p>
      </div>

      {/* Nút trigger re-render */}
      <button 
        onClick={handleTriggerReRender}
        className="btn"
        style={{ marginBottom: '1.5rem', backgroundColor: '#FF6B6B' }}
      >
        🔄 Trigger Parent Re-render
      </button>

      {/* Thông báo */}
      {showMessage && (
        <div className="result" style={{
          marginBottom: '1.5rem',
          backgroundColor: '#51CF66',
          padding: '0.75rem'
        }}>
          <p style={{ margin: 0 }}>✅ Parent re-rendered! Nhưng cards KHÔNG render lại (React.memo).</p>
        </div>
      )}

      {/* Danh sách card */}
      <div>
        <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.3rem' }}>
          👥 Danh sách {students.length} học sinh
        </h2>
        
        {students.map(student => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            email={student.email}
            age={student.age}
          />
        ))}
      </div>

      {/* Hướng dẫn */}
      <div style={{
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        padding: '1rem',
        borderRadius: '6px',
        marginTop: '1.5rem',
        fontSize: '0.9rem'
      }}>
        <p><strong>💡 Cách hoạt động:</strong></p>
        <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem' }}>
          <li>Mở <strong>Console (F12)</strong> để xem logs</li>
          <li>Bấn "🔄 Trigger Parent Re-render" → Parent re-render</li>
          <li>Bạn sẽ thấy "🔄 MemoComponent rendering..." trong Console</li>
          <li>Nhưng <strong>KHÔNG</strong> thấy "🎓 Rendering card..." vì React.memo ngăn render lại</li>
          <li>Cards chỉ render lại nếu props (name, email, age) thay đổi</li>
        </ul>
        <p style={{ marginTop: '1rem', fontStyle: 'italic' }}>
          🔍 So sánh: Nếu bỏ React.memo, bạn sẽ thấy tất cả 10 card log "🎓 Rendering card..." mỗi lần parent re-render!
        </p>
      </div>
    </div>
  )
}
