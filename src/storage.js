import { Item, Project, projectsList , CustomList} from "./todo.js";

function updateStorage() {
    localStorage.setItem("projects", JSON.stringify(projectsList.list));
}

function updateList() {

    let storageList = JSON.parse(localStorage.getItem("projects"));

    if (storageList === null) {
        const defaultProject = new Project("Default Project");
        const defaultItem = new Item("Default Item", "Hello World!", "2026-12-31T11:59:59", "low");
        defaultProject.addItem(defaultItem);
        projectsList.addProject(defaultProject);
        storageList = projectsList.list;
    }

    projectsList.clear();

    // Copy name and items of stored projects
    for (const projectProperties of storageList) {
        const project = new Project(projectProperties.name);
        project.items = new CustomList(...projectProperties.items);
        projectsList.list.push(project); // Prevent reversing
    }

}

export { updateStorage, updateList };
