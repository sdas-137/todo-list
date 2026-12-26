// Helper class to keep code DRY
class CustomList extends Array {

    remove(item) {
        for (let i = 0; i < this.length; i++) {
            if (this[i] === item) {
                this.splice(i, 1);
                break;
            }
        }
    }

}

// Item class

class Item {

    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.id = crypto.randomUUID();
        this.checked = false;
    }

}


// Project class

class Project {

    constructor(name) {
        this.name = name;
        this.items = new CustomList();
        this.id = crypto.randomUUID();
    }

    clear() {
        this.items = new CustomList();
    }

    addItem(item) {
        this.items.unshift(item);
    }

    removeItem(item) {
        this.items.remove(item);
    }

}


// Projects list

class projectsList {

    static list = new CustomList();

    static clear() {
        this.list = new CustomList();
    }

    static addProject(project) {
        this.list.unshift(project);
    }

    static removeProject(project) {
        this.list.remove(project);
    }

}


export { Item, Project, projectsList, CustomList };
