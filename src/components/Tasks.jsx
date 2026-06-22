import NewTask from "./NewTask";

export default function Tasks({ onAdd, onDelete, tasks }) {
  return (
    <section>
      <h3 className="text-2xl font-bold text-stone-700 mb-4">任務清單</h3>
      <NewTask onAdd={onAdd} />
      {tasks.length === 0 && <p className="my-4 text-stone-800">此專案尚未有任何任務項目</p>}
      {tasks.length > 0 && (
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
          {tasks.map((task, index) => {
            return (
              <li key={task.id} className="flex justify-between my-4">
                <span className="text-stone-500 font-semibold">{index + 1}</span>
                <span>{task.content}</span>
                <button onClick={() => onDelete(task.id)} className="text-stone-700 hover:text-red-500">
                  清除
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
