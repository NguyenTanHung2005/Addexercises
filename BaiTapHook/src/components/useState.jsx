//Import hook useState từ React để tạo state
import { useState } from 'react'


export function useAgeCalculator()// cho phép các component khác sử dụng hook này
{
  const [name, setName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [age, setAge] = useState(null)

  const calculateAge = () => {
    if (!name.trim() || !dateOfBirth) {
      alert('Vui lòng nhập đầy đủ thông tin!')
      return
    }//ràng buộc thông tin đầy đủ

    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    
    if (birthDate > today) {
      alert('Ngày sinh không thể trong tương lai!')
      return
    }//ràng buộc ngày sinh đúng logic

    //logic tính tuổi
    let calculatedAge = today.getFullYear() - birthDate.getFullYear() 
    const monthDifference = today.getMonth() - birthDate.getMonth()
    
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--
    }

    setAge(calculatedAge)
    console.log('Tên:', name)
    console.log('Ngày sinh:', dateOfBirth)
    console.log('Tuổi:', calculatedAge)
  }

  return {
    name,
    setName,
    dateOfBirth,
    setDateOfBirth,
    age,
    setAge,
    calculateAge
  }
    //Hook trả về object chứa tất cả state và function
    //Component khác có thể destructure và sử dụng
}
