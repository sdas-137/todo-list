import { Item, Project, projectsList } from "./todo.js";
import { updateStorage } from "./storage.js";

let currentProject = new Project("");
let currentMode = "";

function createItemCard(project, item) {

    const itemCard = document.createElement("div");
    itemCard.classList.add("item");
    itemCard.dataset.priority = item.priority; // For CSS

    const itemCardTitle = document.createElement("h4");
    itemCardTitle.classList.add("item-title");
    itemCardTitle.textContent = item.title;

    const itemCardDueDate = document.createElement("p");
    itemCardDueDate.classList.add("due-date");
    itemCardDueDate.textContent = `Due date: ${item.dueDate}`;

    const itemCardHidden = document.createElement("div");
    itemCardHidden.classList.add("hidden");

    const itemCardDescription = document.createElement("p");
    itemCardDescription.classList.add("description");
    itemCardDescription.textContent = item.description;

    const itemCardPriority = document.createElement("p");
    itemCardPriority.classList.add("priority");
    itemCardPriority.textContent = `Priority: ${item.priority}`;

    itemCardHidden.append(itemCardDescription, itemCardPriority);
    itemCardHidden.setAttribute("hidden", "");

    const toggleHiddenButton = document.createElement("button");
    toggleHiddenButton.classList.add("toggle-hidden");
    toggleHiddenButton.textContent = "Show More";
    toggleHiddenButton.addEventListener("click", () => {
        itemCardHidden.toggleAttribute("hidden");
        toggleHiddenButton.textContent = (itemCardHidden.hasAttribute("hidden")) ? "Show More" : "Show Less";
    });

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("remove-item");
    deleteButton.textContent = "Remove Item";
    deleteButton.addEventListener("click", () => {
        project.removeItem(item);
        updateStorage();
        itemCard.remove();
    });

    const editButton = document.createElement("button");
    editButton.classList.add("edit-item");
    editButton.textContent = "Edit Item";
    editButton.command = "show-modal";
    editButton.setAttribute("commandfor", "item-creation-dialog");
    editButton.addEventListener("click", () => {
        const itemCreationProject = document.querySelector(".item-creation-project");
        itemCreationProject.textContent = `In project: ${project.name}`;
        currentProject = project;
        currentMode = "edit";
    });

    itemCard.append(itemCardTitle, itemCardDueDate, toggleHiddenButton, itemCardHidden, deleteButton, editButton);

    return itemCard;

}


function createProjectCard(project) {
    
    const projectCard = document.createElement("div");
    projectCard.classList.add("project");

    const projectCardName = document.createElement("h3");
    projectCardName.classList.add("project-name");
    projectCardName.textContent = project.name;

    const deleteProjectButton = document.createElement("button");
    deleteProjectButton.classList.add("delete-project");
    deleteProjectButton.textContent = "Delete Project";
    deleteProjectButton.addEventListener("click", () => {
        projectsList.removeProject(project);
        updateStorage();
        projectCard.remove();
    });

    const newItemButton = document.createElement("button");
    newItemButton.classList.add("new-item");
    newItemButton.textContent = "+ Item";
    newItemButton.command = "show-modal";
    newItemButton.setAttribute("commandfor", "item-creation-dialog");
    newItemButton.addEventListener("click", () => {
        const itemCreationProject = document.querySelector(".item-creation-project");
        itemCreationProject.textContent = `For project: ${project.name}`;
        currentProject = project;
        currentMode = "create";
    });

    const projectCardItems = document.createElement("div");
    projectCardItems.classList.add("project-items");
    for (const item of project.items) {
        const itemCard = createItemCard(project, item);
        projectCardItems.appendChild(itemCard);
    }

    const toggleItemsButton = document.createElement("button");
    toggleItemsButton.classList.add("show-items");
    toggleItemsButton.textContent = "Hide Items";
    toggleItemsButton.addEventListener("click", () => {
        projectCardItems.toggleAttribute("hidden");
        toggleItemsButton.textContent = (projectCardItems.hasAttribute("hidden")) ? `Show Items (${project.items.length})` : "Hide Items";
    });

    projectCard.append(projectCardName, deleteProjectButton, newItemButton, toggleItemsButton, projectCardItems);

    return projectCard;

}


function populateProjectsList() {

    const projectsListCard = document.querySelector(".projects");

    projectsListCard.replaceChildren(); // Clear container first

    for (const project of projectsList.list) { // Then populate
        const projectCard = createProjectCard(project);
        projectsListCard.appendChild(projectCard);
    }

}


function createProjectFunctionality() {

    const formArea = document.querySelector(".project-creation-form");
    const newProjectButton = document.querySelector(".new-project");
    const newProjectName = document.querySelector("#new-project-name");
    const createProjectButton = document.querySelector(".create-project");
    const cancelProjectButton = document.querySelector(".cancel-project");

    newProjectButton.addEventListener("click", () => {
        formArea.removeAttribute("hidden");
    });

    createProjectButton.addEventListener("click", () => {
        const newProject = new Project(newProjectName.value);
        projectsList.addProject(newProject);
        updateStorage();
        populateProjectsList();
        formArea.setAttribute("hidden", "");
    });

    cancelProjectButton.addEventListener("click", () => {
        formArea.setAttribute("hidden", "");
    });

}


function createItemFunctionality() {

    const createItemForm = document.querySelector(".item-creation-form");
    const createItemButton = document.querySelector(".create-item");
    const cancelItemButton = document.querySelector(".cancel-item");

    createItemButton.addEventListener("click", () => {
        const newItemTitle = document.querySelector("#new-item-title");
        const newItemDescription = document.querySelector("#new-item-description");
        const newItemDate = document.querySelector("#new-item-date");
        const newItemRadio = document.querySelectorAll(".item-creation-field > input[type='radio']");
        let checkedValue = "high";
        for (const radio of newItemRadio) {
            if (radio.checked) {
                checkedValue = radio.value;
            }
        }
        const inputItem = new Item(newItemTitle.value, newItemDescription.value, newItemDate.value, checkedValue);
        currentProject.addItem(inputItem);
        const inputItemCard = createItemCard(currentProject, inputItem);
        updateStorage();
        populateProjectsList();
        createItemForm.reset();
    });

    cancelItemButton.addEventListener("click", () => {
        createItemForm.reset();
    });

}

export { createItemCard, createProjectCard, populateProjectsList, createProjectFunctionality, createItemFunctionality };
