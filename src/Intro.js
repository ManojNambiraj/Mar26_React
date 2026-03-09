import React from "react";
import NewBtn from "./NewBtn";

function Intro() {
  function handleBtn(values) {
    alert(values);
  }

  return (
    <div>
      <h1>Hello world</h1>

      <p>Hi, Good evening.. Have a nice day...!</p>

      <NewBtn btnName="Movies" btnColor="red" handleBtn={handleBtn} />
      <NewBtn btnName="Dance" btnColor="blue" handleBtn={handleBtn} />
      <NewBtn btnName="Books" btnColor="green" handleBtn={handleBtn} />
      <NewBtn btnName="Bikes" btnColor="orange" handleBtn={handleBtn} />
    </div>
  );
}

export default Intro;
