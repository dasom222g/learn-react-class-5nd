import React, { useState } from 'react'
// import Button from './Button'

const Greeting = () => {
  // logic
  // let username = "사용자"
  const [username, setUsername] = useState("사용자")

  const handleClick = () => {
    console.log("click!!")
    // 1. 사용자 입력값 받기
    // 2. 받은 값을 username에 재할당하기
    const result = window.prompt("이름을 입력해주세요")
    setUsername(result)
    // console.log("🚀 ~ username:", username)
  }

  // view
  return (
    <div className='greeting'>
      <h1>안녕하세요, {username}님!</h1>
      <p>오늘도 따뜻한 하루 되세요.</p>
      {/* 미션 버튼태그를 Button컴포넌트로 만들고 불러오세요 */}
      <button type='button' onClick={handleClick}>이름 바꾸기</button>
      {/* <Button /> */}
    </div>
  )
}

export default Greeting