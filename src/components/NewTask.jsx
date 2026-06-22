import { useRef, useState } from "react";

import Modal from "./Modal";

export default function NewTask({ onAdd }) {
  const [enteredTask, setEnteredTask] = useState("");
  const modal = useRef();

  function handleChange(event) {
    setEnteredTask(event.target.value);
  }

  function handleClick() {
    // validation
    if (enteredTask.trim() === "") {
      // show error modal
      modal.current.open();
      return;
    }

    onAdd(enteredTask);
    setEnteredTask(""); // reset input
  }

  return (
    <>
      <Modal ref={modal} btnCaption="Okay">
        <h2 className="text-xl font-bold text-stone-700 my-4 ">無效的輸入</h2>
        <p className="text-stone-600 mb-4">Oops ... 似乎你沒有輸入任何文字</p>
        <p className="text-stone-600 mb-4">請確認在欄位中輸入文字後再新增</p>
      </Modal>
      <div className="flex items-center gap-4">
        <input onChange={handleChange} value={enteredTask} type="text" className="w-64 px-2 py-1 rounded-sm bg-stone-200" />
        <button onClick={handleClick} className="text-stone-700 hover:text-stone-950">
          新增任務
        </button>
      </div>
    </>
  );
}
