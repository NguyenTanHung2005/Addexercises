import React, { useState, useMemo } from 'react'
import '../App.css'

/**
 * Tại sao dùng useMemo:
 * - Sắp xếp danh sách 10 học sinh là tính toán khá "nặng".
 * - Nếu không dùng useMemo, danh sách sẽ được sắp xếp lại
 *   mỗi khi component render (ngay cả khi data không thay đổi).
 * - useMemo chỉ sắp xếp lại khi students hoặc sortBy thay đổi.
 * - Bạn sẽ thấy console.log "Sorting..." chỉ khi data thực sự thay đổi.
 */

// Danh sách học sinh mẫu (10 người)
const initialStudents = [
  { id: 1, name: 'Nguyễn Văn A', age: 18, score: 8.5 },
  { id: 2, name: 'Trần Thị B', age: 19, score: 9.0 },
  { id: 3, name: 'Lê Minh C', age: 17, score: 7.5 },
  { id: 4, name: 'Phạm Hồng D', age: 18, score: 8.8 },
  { id: 5, name: 'Hoàng Văn E', age: 20, score: 9.5 },
  { id: 6, name: 'Võ Thị F', age: 17, score: 8.0 },
  { id: 7, name: 'Bùi Minh G', age: 19, score: 7.8 },
  { id: 8, name: 'Đặng Hữu H', age: 18, score: 9.2 },
  { id: 9, name: 'Nông Thị I', age: 17, score: 8.3 },
  { id: 10, name: 'Đinh Văn K', age: 20, score: 9.1 }
]

export default function UseMemoComponent() {
  // State lưu danh sách học sinh
  const [students] = useState(initialStudents)
  
  // State lưu loại sắp xếp: 'age' hoặc 'score'
  const [sortBy, setSortBy] = useState('age')
  
  // State điều khiển hiển thị danh sách
  const [showList, setShowList] = useState(false)

  // useMemo: Sắp xếp danh sách, chỉ tính lại khi students hoặc sortBy thay đổi
  const sortedStudents = useMemo(() => {
    console.log('🔄 Sorting students...')
    
    // Copy mảng để không thay đổi mảng gốc
    const sorted = [...students]
    
    if (sortBy === 'age') {
      // Sắp xếp theo tuổi (tăng dần)
      sorted.sort((a, b) => a.age - b.age)
    } else if (sortBy === 'score') {
      // Sắp xếp theo điểm (giảm dần)
      sorted.sort((a, b) => b.score - a.score)
    }
    
    return sorted
  }, [students, sortBy])  // Dependency: chỉ tính lại khi students hoặc sortBy thay đổi

  // Hàm xử lý khi nhấn button Sắp xếp theo Tuổi
  const handleSortByAge = () => {
    setSortBy('age')
    setShowList(true)
    console.log('📋 Danh sách sắp xếp theo Tuổi:')
    const sorted = [...students].sort((a, b) => a.age - b.age)
    console.table(sorted)
  }

  // Hàm xử lý khi nhấn button Sắp xếp theo Điểm
  const handleSortByScore = () => {
    setSortBy('score')
    setShowList(true)
    console.log(' Danh sách sắp xếp theo Điểm:')
    const sorted = [...students].sort((a, b) => b.score - a.score)
    console.table(sorted)
  }

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <h1>Sắp Xếp Danh Sách Học Sinh (sử dụng useMemo)</h1>

      {/* Thông tin */}
      <div style={{ 
        textAlign: 'left', 
        backgroundColor: 'rgba(255, 255, 255, 0.1)', 
        padding: '1rem', 
        borderRadius: '6px',
        marginBottom: '1rem'
      }}>
        <p><strong>Danh sách:</strong> {students.length} học sinh</p>
        <p><strong>Trạng thái sắp xếp:</strong> {sortBy === 'age' ? ' Theo Tuổi' : ' Theo Điểm'}</p>
      </div>

      {/* Các nút sắp xếp */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <button 
          onClick={handleSortByAge} 
          className="btn"
          style={{ 
            backgroundColor: sortBy === 'age' ? '#4CAF50' : 'white',
            color: sortBy === 'age' ? 'white' : '#667eea'
          }}
        >
          Sắp xếp theo Tuổi
        </button>
        
        <button 
          onClick={handleSortByScore} 
          className="btn"
          style={{ 
            backgroundColor: sortBy === 'score' ? '#4CAF50' : 'white',
            color: sortBy === 'score' ? 'white' : '#667eea',
            width: '100%'
          }}
        >
          Sắp xếp theo Điểm
        </button>
      </div>

      {/* Hiển thị danh sách */}
      {showList && (
        <div className="result" style={{ marginTop: '1rem', textAlign: 'left' }}>
          <h2 style={{ textAlign: 'center', marginTop: 0 }}>
            📋 Danh Sách Đã Sắp Xếp
          </h2>
          
          {/* Bảng danh sách */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              color: 'white'
            }}>
              <thead>
                <tr style={{ 
                  backgroundColor: 'rgba(0, 0, 0, 0.2)',
                  borderBottom: '2px solid rgba(255, 255, 255, 0.3)'
                }}>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>STT</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>Tên</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>Tuổi</th>
                  <th style={{ padding: '0.75rem', textAlign: 'center' }}>Điểm</th>
                </tr>
              </thead>
              <tbody>
                {sortedStudents.map((student, index) => (
                  <tr 
                    key={student.id}
                    style={{ 
                      backgroundColor: index % 2 === 0 ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <td style={{ padding: '0.75rem' }}>{index + 1}</td>
                    <td style={{ padding: '0.75rem' }}>{student.name}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'center' }}>{student.age}</td>
                    <td style={{ padding: '0.75rem', textAlign: 'center', fontWeight: 'bold' }}>
                      {student.score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Thống kê */}
          <div style={{
            marginTop: '1rem',
            padding: '1rem',
            backgroundColor: 'rgba(0, 0, 0, 0.2)',
            borderRadius: '6px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1rem'
          }}>
            <div>
              <p><strong>Tuổi trung bình:</strong></p>
              <p style={{ fontSize: '1.2rem', margin: 0 }}>
                {(sortedStudents.reduce((sum, s) => sum + s.age, 0) / sortedStudents.length).toFixed(1)}
              </p>
            </div>
            <div>
              <p><strong>Điểm trung bình:</strong></p>
              <p style={{ fontSize: '1.2rem', margin: 0 }}>
                {(sortedStudents.reduce((sum, s) => sum + s.score, 0) / sortedStudents.length).toFixed(1)}
              </p>
            </div>
          </div>

          {/* Hướng dẫn */}
          <p style={{
            marginTop: '1rem',
            fontSize: '0.9rem',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            padding: '0.75rem',
            borderRadius: '4px',
            fontStyle: 'italic'
          }}>
            Mở Console để xem " Sorting students..." chỉ khi sắp xếp thực sự chạy!
          </p>
        </div>
      )}
    </div>
  )
}
