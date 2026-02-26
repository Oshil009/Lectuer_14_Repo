// const toDoJson = async () => {
//     const res = await fetch("https://jsonplaceholder.typicode.com/todos");
//     const data = await res.json();
//     return data;
// }
// const getTodoDone = async () => {
//     const data = await toDoJson();
//     const done = data.filter((elem) => {
//         return elem.completed === true;
//     })
//     return done;
// }
// const getTodoNotDone = async () => {
//     const data = await toDoJson();
//     const notDone = data.filter((elem) => {
//         return elem.completed === false;
//     })
//     return notDone;
// }

const getAndStoreData = async () => {
    const localData = localStorage.getItem("toDoData");
    if (localData) {
        return JSON.parse(localData);
    }
    else {
        try {
            const res = fetch("https://jsonplaceholder.typicode.com/todos");
            const data = await res.then((response) => response.json());
            localStorage.setItem("toDoData", JSON.stringify(data));
            return data;
        }
        catch (err) {
            console.log(err);
        }
    }
}
const dataFilterDone = async () => {
    const localDataDone = localStorage.getItem("toDoDataDone");
    if (localDataDone) {
        return JSON.parse(localDataDone);
    } else {
        try {
            const data = await getAndStoreData();
            const done = data.filter((elem) => {
                return elem.completed === true;
            })
            localStorage.setItem("toDoDataDone", JSON.stringify(done));
            return done;
        } catch (err) {
            console.log(err);
        }
    }
}
const dataFilterNotDone = async () => {
    const localDataNotDone = localStorage.getItem("toDoDataNotDone");
    if (localDataNotDone) {
        return JSON.parse(localDataNotDone);
    } else {
        try {
            const data = await getAndStoreData();
            const notDone = data.filter((elem) => {
                return elem.completed === false;
            })
            localStorage.setItem("toDoDataNotDone", JSON.stringify(notDone));
            return notDone;
        } catch (err) {
            console.log(err);
        }
    }
}
const deleteItem = (id) => {
    const localtoDoData = JSON.parse(localStorage.getItem("toDoData"));
    const localtoDoDataDone = JSON.parse(localStorage.getItem("toDoDataDone"));
    const localtoDoDataNotDone = JSON.parse(localStorage.getItem("toDoDataNotDone"));
    const updatedToDoData = localtoDoData.filter((elem) => {
        return elem.id !== id;
    })
    const updatedToDoDataDone = localtoDoDataDone.filter((elem)=>{
        return elem.id !== id;
    })
    const updatedToDoDataNotDone = localtoDoDataNotDone.filter((elem)=>{
        return elem.id !== id;
    })
    localStorage.setItem("toDoData", JSON.stringify(updatedToDoData));
    localStorage.setItem("toDoDataDone", JSON.stringify(updatedToDoDataDone));
    localStorage.setItem("toDoDataNotDone", JSON.stringify(updatedToDoDataNotDone));
    console.log(`Item deleted successfully with id: ${id}`);
    }

getAndStoreData()
dataFilterDone()
dataFilterNotDone()