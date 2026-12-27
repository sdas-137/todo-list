import { format } from "date-fns";

function myFormat(dateTime) {
    return format(`${dateTime}:00`, "EEEE',' do MMMM y',' h:mm a");
}

export { myFormat };
