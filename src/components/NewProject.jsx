import { useRef } from "react";
import Input from "./Input.jsx";
import Modal from "./Modal.jsx";

export default function NewProject({ onAdd, onCancel }) {
  const modal = useRef();
  const titleInput = useRef();
  const descriptionInput = useRef();
  const dueDateInput = useRef();

  function handleSave() {
    const enteredTitle = titleInput.current.value;
    const enteredDescription = descriptionInput.current.value;
    const enteredDueDate = dueDateInput.current.value;

    // validation
    if (enteredTitle.trim() === "" || enteredDescription.trim() === "" || enteredDueDate.trim() === "") {
      // show error modal
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate,
    });
  }

  return (
    <>
      <Modal ref={modal} btnCaption="Okay">
        <h2 className="text-xl font-bold text-stone-700 my-4 ">無效的輸入</h2>
        <p className="text-stone-600 mb-4">Oops ... 你似乎有欄位沒有填寫內容</p>
        <p className="text-stone-600 mb-4">請確認所有欄位皆有填寫文字後再點選儲存</p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button onClick={onCancel} className="text-stone-800 hover:text-stone-950">
              取消
            </button>
          </li>
          <li>
            <button onClick={handleSave} className="bg-stone-800 text-stone-50 hover:bg-stone-950 px-6 py-2 rounded-md">
              儲存
            </button>
          </li>
        </menu>
        <div>
          <Input label="計畫名稱" ref={titleInput} type="text" />
          <Input isTextarea label="計畫說明" ref={descriptionInput} />
          <Input label="到期日" ref={dueDateInput} type="date" />
        </div>
      </div>
    </>
  );
}
