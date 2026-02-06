import './App.css'
import { useAgeCalculator } from './components/useState'
import UseEffectComponent from './components/useEffect'
import UseReducerComponent from './components/useReducer'
import UseMemoComponent from './components/useMemo'
import UseCallbackComponent from './components/useCallback'
import MemoComponent from './components/memo'

function App() {
  //Lấy ra toàn bộ state và function từ hook
  //có thể dùng name, setName, calculateAge() trực tiếp
  const { name, setName, dateOfBirth, setDateOfBirth, age, calculateAge } = useAgeCalculator()

  return (
    <>
      {/* tạo form nhập tuổi */}
      <div className="container">
      <h1>Tính Tuổi (sử dụng useState)</h1>
      <div className="form-group">
        <label htmlFor="name">Tên:</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nhập tên của bạn"
        />
      </div>

      <div className="form-group">
        <label htmlFor="dob">Ngày tháng năm sinh:</label>
        <input
          id="dob"
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
        />
      </div>

      <button onClick={calculateAge} className="btn">
        Tính Tuổi
      </button>

      {age !== null && (
        <div className="result">
          <h2>{name}, bạn {age} tuổi</h2>
        </div>
      )}
    </div>
      {/* tạo form nhập điểm */}
      <UseEffectComponent />
      {/* tạo form đăng ký */}
      <UseReducerComponent />
      {/* tạo danh sách sắp xếp học sinh */}
      <UseMemoComponent />
      {/* tạo counter với callback */}
      <UseCallbackComponent />
      {/* tạo danh sách card học sinh với memo */}
      <MemoComponent />
    </>
  )
}

export default App
