import React, { useState, useEffect } from 'react'
import '../App.css'

/**
 * Tại sao dùng `useEffect`:
 * - Việc nhấn nút được coi là một side-effect (yêu cầu tính toán). Bằng
 *   cách dùng `show` làm dependency cho `useEffect`
 *   sự kiện (nhấn nút) và phần logic tính toán.
 */

export default function UseEffectComponent() {
  // state cho 3 input (lưu dạng chuỗi vì giá trị từ input là string)
  const [math, setMath] = useState('')
  const [literature, setLiterature] = useState('')
  const [english, setEnglish] = useState('')

  // state lưu kết quả tính toán
  const [average, setAverage] = useState(null)

  // cờ điều khiển: khi true sẽ kích hoạt useEffect để tính toán
  const [show, setShow] = useState(false)

  // Effect: chạy khi `show` thay đổi. Nhiệm vụ: parse, validate, compute
  useEffect(() => {
    // Nếu chưa yêu cầu tính (show === false) thì dừng
    if (!show) return

    // Chuyển chuỗi sang số (nếu không phải số sẽ thành NaN)
    const m = parseFloat(math)
    const l = parseFloat(literature)
    const e = parseFloat(english)

    // Kiểm tra hợp lệ: tất cả phải là số
    if (isNaN(m) || isNaN(l) || isNaN(e)) {
      setAverage('Không hợp lệ')
      return
    }

    // Tính trung bình và làm tròn 2 chữ số
    const avg = (m + l + e) / 3
    const result = Math.round(avg * 100) / 100
    setAverage(result)
    
    // Log ra console
    console.log('Điểm Toán:', m)
    console.log('Điểm Văn:', l)
    console.log('Điểm Ngoại Ngữ:', e)
    console.log('Điểm Trung Bình:', result)
  }, [show])

  // Hàm xử lý khi nhấn nút: bật `show` để effect chạy
  const handleCalculate = () => {
    setShow(true)
  }

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <h1>Điểm Trung Bình (sử dụng useEffect)</h1>

      {/* Input: điểm Toán */}
      <div className="form-group">
        <label>Điểm Toán:</label>
        <input
          type="text"
          value={math}
          onChange={(e) => {
            setMath(e.target.value)
            // Khi người dùng sửa input, reset kết quả cũ để tránh hiển thị sai
            setShow(false)
            setAverage(null)
          }}
          placeholder="0 - 10"
        />
      </div>

      {/* Input: điểm Văn */}
      <div className="form-group">
        <label>Điểm Văn:</label>
        <input
          type="text"
          value={literature}
          onChange={(e) => {
            setLiterature(e.target.value)
            setShow(false)
            setAverage(null)
          }}
          placeholder="0 - 10"
        />
      </div>

      {/* Input: điểm Ngoại ngữ */}
      <div className="form-group">
        <label>Điểm Ngoại Ngữ:</label>
        <input
          type="text"
          value={english}
          onChange={(e) => {
            setEnglish(e.target.value)
            setShow(false)
            setAverage(null)
          }}
          placeholder="0 - 10"
        />
      </div>

      <button onClick={handleCalculate} className="btn">Tính Trung Bình</button>

      {/* Hiển thị kết quả: chỉ hiện sau khi đã bấm nút */}
      {show && (
        <div className="result" style={{ marginTop: '1rem' }}>
          <h2>Kết quả: {average === null ? '...' : average}</h2>
        </div>
      )}
    </div>
  )
}
