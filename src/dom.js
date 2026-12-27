import { Item, Project, projectsList } from "./todo.js";
import { updateStorage } from "./storage.js";
import { resolveName, listItems } from "./name-system.js";
import { myFormat } from "./date-system.js";


/* Helper class to hold current selected stuff
** mode possible values:
**  create
**  edit
**  delete-item
**  delete-project
*/
const current = {

    mode: "",
    project: new Project(""),
    item: new Item("", "", "", ""),

    updateCurrent: function(newMode, newProject, newItem) {
        this.mode = newMode;
        this.project = newProject;
        this.item = newItem;
    }

};


/* Helper function to sanitize user title input
** type possible values:
**  Item
**  Project
*/
function sanitizeTitleInput(input, type) {

    // Remove leading and trailing whitespace and create default name if blank
    input = input.trim();
    if (input === "") input = `Unnamed ${type}`;

    let namesList = [];

    if (type === "Item") {
        for (const item of current.project.items) {
            namesList.push(item.title);
        }
    }
    else if (type === "Project") {
        for (const project of projectsList.list) {
            namesList.push(project.name);
        }
    }

    if (current.mode === "edit") {
        namesList.splice(namesList.indexOf(input), 1);
    }

    input = resolveName(input, namesList);

    return input;

}


// Helper function to list item names when items are hidden
function listItemNames(containerElement, itemsList) {
    let namesList = [];
    for (const item of itemsList) namesList.push(item.title);
    const result = listItems(namesList);
    containerElement.textContent = result;
}


function createItemCard(project, item) {

    const itemCard = document.createElement("div");
    itemCard.classList.add("item");
    itemCard.dataset.id = item.id;
    itemCard.dataset.priority = item.priority; // For CSS

    const itemCardTitle = document.createElement("h4");
    itemCardTitle.classList.add("item-title");
    itemCardTitle.style.display = "inline"; // Putting inside CSS is better
    itemCardTitle.textContent = item.title;

    const itemCardChecked = document.createElement("input");
    itemCardChecked.classList.add("item-checkbox");
    itemCardChecked.type = "checkbox";
    if (item.checked) itemCardChecked.setAttribute("checked", "");
    itemCardChecked.addEventListener("change", () => {
        item.checked = itemCardChecked.checked;
        updateStorage();
    });

    const itemCardDueDate = document.createElement("p");
    itemCardDueDate.classList.add("due-date");
    itemCardDueDate.textContent = `Due: ${myFormat(item.dueDate)}`;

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
    deleteButton.classList.add("remove-item", "bad");
    deleteButton.textContent = "Remove Item";
    deleteButton.command = "show-modal";
    deleteButton.setAttribute("commandfor", "confirm-deletion-dialog");
    deleteButton.addEventListener("click", () => {
        current.updateCurrent("delete-item", project, item);
        configureConfirmValues();
    });

    const editButton = document.createElement("button");
    editButton.classList.add("edit-item");
    editButton.textContent = "Edit Item";
    editButton.command = "show-modal";
    editButton.setAttribute("commandfor", "item-creation-dialog");
    editButton.addEventListener("click", () => {
        current.updateCurrent("edit", project, item);
        configureModalValues();
    });

    const itemCardButtonContainer = document.createElement("div");
    itemCardButtonContainer.classList.add("buttons-container");
    itemCardButtonContainer.append(editButton, deleteButton);

    itemCard.append(itemCardTitle, itemCardChecked, itemCardDueDate, toggleHiddenButton, itemCardHidden, itemCardButtonContainer);

    return itemCard;

}


function createProjectCard(project) {
    
    const projectCard = document.createElement("div");
    projectCard.classList.add("project");

    const projectCardName = document.createElement("h3");
    projectCardName.classList.add("project-name");
    projectCardName.textContent = project.name;

    const renameProjectButton = document.createElement("button");
    renameProjectButton.classList.add("rename-project");
    renameProjectButton.textContent = "Rename";
    renameProjectButton.addEventListener("click", () => {

        current.updateCurrent("edit", current.project, current.item);

        const renameProjectInput = document.createElement("input");
        renameProjectInput.type = "text";
        renameProjectInput.id = "rename-project-input";
        renameProjectInput.name = "rename-project-input";
        renameProjectInput.value = project.name;
        projectCardName.textContent = "";
        projectCardName.appendChild(renameProjectInput);
        renameProjectInput.focus();

        const confirmRenameProjectButton = document.createElement("button");
        confirmRenameProjectButton.classList.add("confirm-project-rename");
        confirmRenameProjectButton.textContent = "Confirm";
        confirmRenameProjectButton.addEventListener("click", () => {
            project.name = sanitizeTitleInput(renameProjectInput.value, "Project");
            updateStorage();
            projectCardName.textContent = project.name;
            projectCardName.appendChild(renameProjectButton);
        });
        projectCardName.appendChild(confirmRenameProjectButton);

        const cancelRenameProjectButton = document.createElement("button");
        cancelRenameProjectButton.classList.add("cancel-project-rename");
        cancelRenameProjectButton.textContent = "Cancel";
        cancelRenameProjectButton.addEventListener("click", () => {
            projectCardName.textContent = project.name;
            projectCardName.appendChild(renameProjectButton);
        });
        projectCardName.appendChild(cancelRenameProjectButton);
        
    });
    projectCardName.appendChild(renameProjectButton);

    const deleteProjectButton = document.createElement("button");
    deleteProjectButton.classList.add("delete-project", "bad");
    deleteProjectButton.textContent = "Delete Project";
    deleteProjectButton.command = "show-modal";
    deleteProjectButton.setAttribute("commandfor", "confirm-deletion-dialog");
    deleteProjectButton.addEventListener("click", () => {
        current.updateCurrent("delete-project", project, current.item);
        configureConfirmValues();
    });

    const newItemButton = document.createElement("button");
    newItemButton.classList.add("new-item", "good");
    newItemButton.textContent = "+ Item";
    newItemButton.command = "show-modal";
    newItemButton.setAttribute("commandfor", "item-creation-dialog");
    newItemButton.addEventListener("click", () => {
        current.updateCurrent("create", project, current.item);
        configureModalValues();
    });

    const projectCardItems = document.createElement("div");
    projectCardItems.classList.add("project-items");
    projectCardItems.setAttribute("hidden", "");
    for (const item of project.items) {
        const itemCard = createItemCard(project, item);
        projectCardItems.appendChild(itemCard);
    }

    const projectCardItemTitles = document.createElement("p");
    projectCardItemTitles.classList.add("project-item-titles");
    listItemNames(projectCardItemTitles, project.items);

    const toggleItemsButton = document.createElement("button");
    toggleItemsButton.classList.add("show-items");
    toggleItemsButton.textContent = `Show Items (${project.items.length})`;
    toggleItemsButton.addEventListener("click", () => {
        projectCardItems.toggleAttribute("hidden");
        projectCardItemTitles.toggleAttribute("hidden");
        toggleItemsButton.textContent = (projectCardItems.hasAttribute("hidden")) ? `Show Items (${project.items.length})` : "Hide Items";
    });

    const projectButtonContainer = document.createElement("div");
    projectButtonContainer.classList.add("project-buttons-container");
    projectButtonContainer.append(toggleItemsButton, newItemButton, deleteProjectButton);

    projectCard.append(projectCardName, projectCardItemTitles, projectButtonContainer, projectCardItems);
    projectCard.dataset.id = project.id;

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
    const projectsListCard = document.querySelector(".projects");

    newProjectButton.addEventListener("click", () => {
        formArea.removeAttribute("hidden");
        newProjectName.focus();
    });

    createProjectButton.addEventListener("click", () => {
        current.updateCurrent("create", current.project, current.item);
        const newProject = new Project(sanitizeTitleInput(newProjectName.value, "Project"));
        projectsList.addProject(newProject);
        updateStorage();
        projectsListCard.prepend(createProjectCard(newProject));
        formArea.setAttribute("hidden", "");
    });

    cancelProjectButton.addEventListener("click", () => {
        formArea.setAttribute("hidden", "");
    });

}


function createItemFunctionality() {

    const createItemForm = document.querySelector(".item-creation-form");
    const newItemTitle = document.querySelector("#new-item-title");
    const newItemDescription = document.querySelector("#new-item-description");
    const newItemDate = document.querySelector("#new-item-date");
    const newItemRadio = document.querySelectorAll(".item-creation-field > input[type='radio']");
    const createItemButton = document.querySelector(".create-item");
    const cancelItemButton = document.querySelector(".cancel-item");
    
    createItemButton.addEventListener("click", () => {

        const parentProjectCard = document.querySelector(`[data-id="${current.project.id}"] > .project-items`);
        const projectCardItemTitles = document.querySelector(`[data-id="${current.project.id}"] > .project-item-titles`);
        
        let checkedValue = "high";
        for (const radio of newItemRadio) {
            if (radio.checked) {
                checkedValue = radio.value;
            }
        }

        if (current.mode === "create") {

            current.item = new Item(sanitizeTitleInput(newItemTitle.value, "Item"), newItemDescription.value, newItemDate.value, checkedValue);
            current.project.addItem(current.item);

            const inputItemCard = createItemCard(current.project, current.item);
            parentProjectCard.prepend(inputItemCard);

            // Increment number of items if item area hidden
            const projectItemsHidden = document.querySelector(`[data-id="${current.project.id}"] > .project-items`).hasAttribute("hidden");
            if (projectItemsHidden) {
                const showItemsButton = document.querySelector(`[data-id="${current.project.id}"] > .project-buttons-container > .show-items`); //
                showItemsButton.textContent = `Show Items (${current.project.items.length})`;
            }

        }

        else if (current.mode === "edit") {

            const selectedProjectID = document.querySelector("#select-project").selectedOptions[0].value;

            // Update item values
            current.item.title = sanitizeTitleInput(newItemTitle.value, "Item");
            current.item.description = newItemDescription.value;
            current.item.dueDate = newItemDate.value;
            current.item.priority = checkedValue;

            // Project is unchanged
            if (selectedProjectID === current.project.id) {
                const currentItemCard = document.querySelector(`[data-id="${current.item.id}"]`);
                currentItemCard.querySelector(".item-title").textContent = current.item.title;
                currentItemCard.querySelector(".due-date").textContent = `Due: ${myFormat(current.item.dueDate)}`;
                currentItemCard.querySelector(".description").textContent = current.item.description;
                currentItemCard.querySelector(".priority").textContent = `Priority: ${current.item.priority}`;
                currentItemCard.dataset.priority = current.item.priority;
            }

            // Item shifted to new project
            else {
                
                // Remove item
                current.project.removeItem(current.item);
                parentProjectCard.removeChild(document.querySelector(`[data-id="${current.item.id}"]`));
    
                // Add item to new project
                for (const project of projectsList.list) {
                    if (project.id === selectedProjectID) {
                        project.addItem(current.item);
                        const inputItemCard = createItemCard(project, current.item);
                        const selectedProjectCard = document.querySelector(`[data-id="${selectedProjectID}"]`);
                        const selectedProjectCardItems = selectedProjectCard.querySelector(".project-items");
                        const selectedProjectCardItemTitles = selectedProjectCard.querySelector(".project-item-titles");
                        const projectItemsHidden = selectedProjectCard.querySelector(".project-items").hasAttribute("hidden");
                        if (projectItemsHidden) {
                            const showItemsButton = selectedProjectCard.querySelector(".show-items");
                            showItemsButton.textContent = `Show Items (${project.items.length})`;
                        }
                        selectedProjectCardItems.prepend(inputItemCard);
                        listItemNames(selectedProjectCardItemTitles, project.items);
                        break;
                    }
                }

            }


        }

        listItemNames(projectCardItemTitles, current.project.items);

        updateStorage();

        createItemForm.reset();

    });

    cancelItemButton.addEventListener("click", () => {
        createItemForm.reset();
    });

}


function configureModalValues() {

    const itemCreationHeading = document.querySelector(".item-creation-heading");
    const itemCreationProject = document.querySelector(".item-creation-project");
    const createItemButton = document.querySelector(".create-item");

    function setModalValues(heading, projectName, createItemButtonText) {
        itemCreationHeading.textContent = heading;
        itemCreationProject.textContent = projectName;
        createItemButton.textContent = createItemButtonText;
    }

    if (current.mode === "edit") {

        setModalValues("Edit Item", "", "Edit");

        // Initialize old values of item in input fields
        document.querySelector("#new-item-title").value = current.item.title;
        document.querySelector("#new-item-description").value = current.item.description;
        document.querySelector("#new-item-date").value = current.item.dueDate;
        const newItemRadio = document.querySelectorAll(".item-creation-field > input[type='radio']");
        for (const radio of newItemRadio) {
            if (radio.value === current.item.priority) {
                radio.checked = true;
                break;
            }
        }

        // Create option to change project when editing item
        const selectNewProjectLabel = document.createElement("label");
        const selectNewProject = document.createElement("select");
        selectNewProject.id = "select-project";
        selectNewProject.name = "select-project";
        selectNewProjectLabel.textContent = "Change Project: ";
        selectNewProjectLabel.setAttribute("for", selectNewProject.id);

        for (const project of projectsList.list) {
            const projectOption = document.createElement("option");
            projectOption.textContent = project.name;
            projectOption.value = project.id;
            if (current.project === project) projectOption.setAttribute("selected", "");
            selectNewProject.appendChild(projectOption);
        }

        itemCreationProject.append(selectNewProjectLabel, selectNewProject);

    }

    else setModalValues("New Item", `For Project: ${current.project.name}`, "Create");
    
}


function deleteThingFunctionality() {
    
    const deleteYesButton = document.querySelector(".delete-yes");
    
    deleteYesButton.addEventListener("click", () => {

        if (current.mode === "delete-item") {
            current.project.removeItem(current.item);
            document.querySelector(`[data-id="${current.item.id}"]`).remove();
            const projectCardItemTitles = document.querySelector(`[data-id="${current.project.id}"] > .project-item-titles`);
            listItemNames(projectCardItemTitles, current.project.items);
        }

        else if (current.mode === "delete-project") {
            projectsList.removeProject(current.project);
            document.querySelector(`[data-id="${current.project.id}"]`).remove();
        }

        updateStorage();

    });

}


function configureConfirmValues() {

    const deletingNotice = document.querySelector(".deleting-notice");

    if (current.mode === "delete-item") deletingNotice.textContent = `Removing Item: ${current.item.title}`;
    else if (current.mode === "delete-project") deletingNotice.textContent = `Deleting Project: ${current.project.name}`;

}

export { createItemCard, createProjectCard, populateProjectsList, createProjectFunctionality, createItemFunctionality, deleteThingFunctionality };
