import Greeting from "./components/Greeting";
import Button from "./components/Button";

function App() {
  // logic
  const handleClick = (data) => {
    console.log("클릭:", data);
  };

  // view
  return (
    <div className="wrap">
      Hello world
      {/* 컴포넌트 불러오기 */}
      <Greeting />
      <Greeting />
      <Greeting />
      <Button text="첫번째 버튼" onButtonClick={handleClick} />
      <Button text="두번째 버튼" onButtonClick={handleClick} />
    </div>
  );
}

export default App;
