import Button from "./Button.jsx";
export default function ProjectsSidebar({ onStartAddProject, projects, onSelectProject, selectedProjectId }) {
  return (
    <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
      <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">你的計畫清單</h2>
      <div>
        <Button onClick={onStartAddProject}>+ 新增計畫</Button>
      </div>
      <ul className="mt-8">
        {projects.map((project) => {
          // highlight selected project
          let btnClass = "w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800";

          if (project.id === selectedProjectId) {
            btnClass += " text-stone-200 bg-stone-800";
          } else {
            btnClass += " text-stone-400";
          }

          return (
            <li key={project.id}>
              <button onClick={() => onSelectProject(project.id)} className={btnClass}>
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
