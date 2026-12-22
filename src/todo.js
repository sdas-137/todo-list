// Item class

class Item {

    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }

}


// Project class

class Project {

    constructor(name) {
        this.name = name;
        this.items = [];
    }

    clear() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    removeItem(item) {
        const newItems = [];
        for (const storedItem of this.items) {
            if (storedItem !== item) {
                newItems.push(item);
            }
        }
        this.items = newItems;
    }

}


// Projects list

class projectsList {

    static list = [];

    static clear() {
        this.list = [];
    }

    static addProject(project) {
        this.list.push(project);
    }

    static removeProject(project) {
        const newList = [];
        for (const storedProject of this.list) {
            if (storedProject !== project) {
                newList.push(project);
            }
        }
        this.list = newList;
    }

}


export { Item, Project, projectsList };
