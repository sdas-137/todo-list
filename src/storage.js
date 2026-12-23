import { Project, projectsList , CustomList} from "./todo.js";

function updateStorage() {
    localStorage.setItem("projects", JSON.stringify(projectsList.list));
}

function updateList() {

    const storageList = JSON.parse(localStorage.getItem("projects"));

    projectsList.clear();

    // Copy name and items of stored projects
    for (const projectProperties of storageList) {
        const project = new Project(projectProperties.name);
        project.items = new CustomList(...projectProperties.items);
        projectsList.addProject(project);
    }

}

export { updateStorage, updateList };
