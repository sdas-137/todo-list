import { Item, Project, projectsList } from "./todo.js";
import { updateStorage, updateList } from "./storage.js";

function createItemCard(item) {

    const itemCard = document.createElement("div");

    const itemCardTitle = document.createElement("h4");
    itemCardTitle.textContent = item.title;

    const itemCardDescription = document.createElement("p");
    itemCardDescription.textContent = item.description;

    const itemCardDueDate = document.createElement("p");
    itemCardDueDate.textContent = `Due date: ${item.dueDate}`;

    const itemCardPriority = document.createElement("p");
    itemCardPriority.textContent = `Priority: ${item.priority}`;

    itemCard.append(itemCardTitle, itemCardDescription, itemCardDueDate, itemCardPriority);

    return itemCard;

}

function createProjectCard(project) {
    
    const projectCard = document.createElement("div");

    const projectCardName = document.createElement("h3");
    projectCardName.textContent = project.name;

    const projectCardItems = document.createElement("div");
    for (const item of project.items) {
        const itemCard = createItemCard(item);
        projectCardItems.appendChild(itemCard);
    }

    projectCard.append(projectCardName, projectCardItems);

    return projectCard;

}

export { createItemCard, createProjectCard };
