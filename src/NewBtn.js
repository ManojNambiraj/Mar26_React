import React from "react";

function NewBtn(props) {
  return (
    <div>
      <button style={{ backgroundColor: props.btnColor, color: "white" }} onClick={() => {props.handleBtn(props.btnName)}}>
        {props.btnName}
      </button>
    </div>
  );
}

export default NewBtn;
