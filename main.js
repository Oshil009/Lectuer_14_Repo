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
let currentTab = 0;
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
// const dataFilterDone = async () => {
//     const localDataDone = localStorage.getItem("toDoDataDone");
//     if (localDataDone) {
//         return JSON.parse(localDataDone);
//     } else {
//         try {
//             const data = await getAndStoreData();
//             const done = data.filter((elem) => {
//                 return elem.completed === true;
//             })
//             localStorage.setItem("toDoDataDone", JSON.stringify(done));
//             return done;
//         } catch (err) {
//             console.log(err);
//         }
//     }
// }
// const dataFilterNotDone = async () => {
//     const localDataNotDone = localStorage.getItem("toDoDataNotDone");
//     if (localDataNotDone) {
//         return JSON.parse(localDataNotDone);
//     } else {
//         try {
//             const data = await getAndStoreData();
//             const notDone = data.filter((elem) => {
//                 return elem.completed === false;
//             })
//             localStorage.setItem("toDoDataNotDone", JSON.stringify(notDone));
//             return notDone;
//         } catch (err) {
//             console.log(err);
//         }
//     }
// }
const getNextId = async () => {
    const data = await getAndStoreData();
    const maxId = Math.max(...data.map(item => item.id));
    return (maxId + 1);
}
const deleteItem = (id) => {
    const localtoDoData = JSON.parse(localStorage.getItem("toDoData"));
    // const localtoDoDataDone = JSON.parse(localStorage.getItem("toDoDataDone"));
    // const localtoDoDataNotDone = JSON.parse(localStorage.getItem("toDoDataNotDone"));
    const updatedToDoData = localtoDoData.filter((elem) => {
        return elem.id !== id;
    })
    // const updatedToDoDataDone = localtoDoDataDone.filter((elem) => {
    //     return elem.id !== id;
    // })
    // const updatedToDoDataNotDone = localtoDoDataNotDone.filter((elem) => {
    //     return elem.id !== id;
    // })
    localStorage.setItem("toDoData", JSON.stringify(updatedToDoData));
    // localStorage.setItem("toDoDataDone", JSON.stringify(updatedToDoDataDone));
    // localStorage.setItem("toDoDataNotDone", JSON.stringify(updatedToDoDataNotDone));
    console.log(`Item deleted successfully with id: ${id}`);
    startApp(currentTab)
}
const addItem = (title) => {
    const localtoDoData = JSON.parse(localStorage.getItem("toDoData"));
    // const localtoDoDataNotDone = JSON.parse(localStorage.getItem("toDoDataNotDone"));
    const newId = localtoDoData.length > 0 ? Math.max(...localtoDoData.map(elem => elem.id)) + 1 : 1;
    const newTodo = {
        userId: 1,
        id: newId,
        title: title,
        completed: false
    }
    localtoDoData.push(newTodo);
    // localtoDoDataNotDone.push(newTodo);
    localStorage.setItem("toDoData", JSON.stringify(localtoDoData));
    // localStorage.setItem("toDoDataNotDone", JSON.stringify(localtoDoDataNotDone));
    console.log(`Item added successfully with title: ${title}`);
}
const updateItem = (id, updatedTitle) => {
    const localtoDoData = JSON.parse(localStorage.getItem("toDoData"));
    // const localtoDoDataDone = JSON.parse(localStorage.getItem("toDoDataDone"));
    // const localtoDoDataNotDone = JSON.parse(localStorage.getItem("toDoDataNotDone"));
    const updatedToDoData = localtoDoData.map((elem) => {
        if (elem.id === id) {
            return { ...elem, title: updatedTitle };
        }
        return elem;
    })
    // const updatedToDoDataDone = localtoDoDataDone.map((elem) => {
    //     if (elem.id === id) {
    //         return { ...elem, title: updatedTitle };
    //     }
    //     return elem;
    // })
    // const updatedToDoDataNotDone = localtoDoDataNotDone.map((elem) => {
    //     if (elem.id === id) {
    //         return { ...elem, title: updatedTitle };
    //     }
    //     return elem;
    // })
    localStorage.setItem("toDoData", JSON.stringify(updatedToDoData));
    // localStorage.setItem("toDoDataDone", JSON.stringify(updatedToDoDataDone));
    // localStorage.setItem("toDoDataNotDone", JSON.stringify(updatedToDoDataNotDone));
    console.log(`Item updated successfully with new title: ${updatedTitle}`);
    startApp(currentTab)

}
const toggleStatus = (id) => {
    try {
        const localtoDoData = JSON.parse(localStorage.getItem("toDoData"));
        // const localtoDoDataDone = JSON.parse(localStorage.getItem("toDoDataDone"));
        // const localtoDoDataNotDone = JSON.parse(localStorage.getItem("toDoDataNotDone"));
        const updatedToDoData = localtoDoData.map((elem) => {
            if (elem.id === id) {
                return { ...elem, completed: !elem.completed };
            }
            return elem;
        })
        // const updatedToDoDataDone = localtoDoDataDone.map((elem) => {
        //     if (elem.id === id) {
        //         return { ...elem, completed: !elem.completed };
        //     }
        //     return elem;
        // })
        // const updatedToDoDataNotDone = localtoDoDataNotDone.map((elem) => {
        //     if (elem.id === id) {
        //         return { ...elem, completed: !elem.completed };
        //     }
        //     return elem;
        // })
        localStorage.setItem("toDoData", JSON.stringify(updatedToDoData));
        // localStorage.setItem("toDoDataDone", JSON.stringify(updatedToDoDataDone));
        // localStorage.setItem("toDoDataNotDone", JSON.stringify(updatedToDoDataNotDone));
        startApp(currentTab);
    } catch (e) {
        console.log(e)
    }
}
window.openEditModal = async (id) => {
    const data = await getAndStoreData() || [];
    const item = data.find(i => i.id === id);
    try {
        if (item) {
            document.getElementById('edit-id').value = item.id;
            document.getElementById('edit-title').value = item.title;
            const myModal = new bootstrap.Modal(document.getElementById('editModal'))
            myModal.show();
        }

    } catch (e) {
        console.log(e);
    }
}
window.saveEdit = async () => {
    const id = parseInt(document.getElementById('edit-id').value);
    const newTitle = document.getElementById('edit-title').value;
    if (newTitle.trim() === "") return alert("Title cannot be empty!");
    let data = await getAndStoreData() || [];
    data = data.map(item => item.id === id ? { ...item, title: newTitle } : item)
    localStorage.setItem("toDoData", JSON.stringify(data));
    const modalInstance = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    if (modalInstance) {
        if (document.activeElement) {
            document.activeElement.blur();
        }
        modalInstance.hide();
        document.body.focus();
    }
    startApp(currentTab);

}
// window.toggleStatus = toggleStatus;
getAndStoreData()
// dataFilterDone()
// dataFilterNotDone()
const items = document.querySelectorAll(".item1,.item2,.item3")
const header = document.querySelector("#header")
const loginPage = document.querySelector(".loginPage")
const allToDosPage = document.querySelector(".allToDos")
const completedPage = document.querySelector(".completed")
const PendingPage = document.querySelector(".Pending")
items.forEach((item, index) => {
    item.addEventListener('click', () => {
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        switch (index) {
            case 0: startApp(index); currentTab = index; break;
            case 1: startApp(index); currentTab = index; break;
            case 2: startApp(index); currentTab = index; break;
            default: console.log("no data");
        }
    })
})
// items[0].addEventListener('click',()=>{
//     allToDosPage.style.display='block'
//     loginPage.style.display='none'
//     completedPage.style.display='none'
//     PendingPage.style.display='none'

// })
// items[1].addEventListener('click',()=>{
//     allToDosPage.style.display='none'
//     loginPage.style.display='none'
//     completedPage.style.display='block'
//     PendingPage.style.display='none'

// })
// items[2].addEventListener('click',()=>{
//     allToDosPage.style.display='none'
//     loginPage.style.display='none'
//     completedPage.style.display='none'
//     PendingPage.style.display='block'

// })
const pages = [allToDosPage, completedPage, PendingPage];
items.forEach((item, index) => {
    item.addEventListener('click', () => {
        [...pages, loginPage].forEach(page => { page.style.display = 'none' })
        pages[index].style.display = "block";
    })
})


const renderCards = (dataArray) => {
    allToDosPage.innerHTML = '<div class="container py-4"><div class="row g-4 justify-content-center"></div></div>';
    const row = allToDosPage.querySelector(".row");

    dataArray.forEach(item => {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-6 col-lg-4";

        col.innerHTML = `
            <div class="card h-100 border-0 shadow-sm hover-card" 
                style="background-color: #fff; border-radius: 12px; overflow: hidden; transition: all 0.3s ease;">
                
                <div class="card-header bg-gradient border-0 py-3" 
                    style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                    <h6 class="card-title  text-capitalize mb-0 fw-bold text-break" 
                        style="font-size: 1rem; letter-spacing: 0.5px;">
                        ${item.title}
                    </h6>
                </div>
                
                <div class="card-body d-flex flex-column py-4 px-3">
                    <div class="mb-3">
                        <small class="text-muted" style="font-size: 0.85rem;">
                            <i class="bi bi-person-circle me-1"></i>User ID: ${item.userId}
                        </small>
                    </div>
                    <div class="mb-4">
                        <small class="text-muted" style="font-size: 0.85rem;">
                            <i class="bi bi-tag me-1"></i>Item ID: ${item.id}
                        </small>
                    </div>
                    
                    <div class="mt-auto pt-3" style="border-top: 1px solid #eee;">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge ${item.completed ? 'bg-success' : 'bg-warning text-dark'} 
                px-3 py-2" style="border-radius: 20px; font-weight: 500;">
                ${item.completed ? '✓ Completed' : '⏳ Pending'}
            </span>
            
            <button class="btn btn-outline-danger btn-sm px-3" 
                onclick="deleteItem(${item.id})"
                style="border-radius: 8px; transition: all 0.3s ease;">
                Delete
            </button>
        </div>

        <div class="d-flex gap-2">
            <button class="btn btn-dark btn-sm flex-fill" 
                onclick="toggleStatus(${item.id})"
                style="border-radius: 8px; font-size: 0.8rem;">
                ${item.completed ? 'Set Pending' : 'Set Done'}
            </button>
            <button class="btn btn-outline-dark btn-sm" onclick="openEditModal(${item.id})"
                style="border-radius: 8px; font-size: 0.8rem;">
                Edit Title
            </button>
        </div>
    </div>
                    </div>
                </div>
            </div>
        `;
        row.appendChild(col);
    });
}

const renderCardsCompleted = (dataArray) => {
    completedPage.innerHTML = '<div class="container py-4"><div class="row g-4 justify-content-center"></div></div>';
    const row = completedPage.querySelector(".row");

    dataArray.forEach(item => {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-6 col-lg-4";

        col.innerHTML = `
            <div class="card h-100 border-0 shadow-sm hover-card" 
                style="background-color: #fff; border-radius: 12px; overflow: hidden; transition: all 0.3s ease;">
                
                <div class="card-header bg-gradient border-0 py-3" 
                    style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                    <h6 class="card-title  text-capitalize mb-0 fw-bold text-break" 
                        style="font-size: 1rem; letter-spacing: 0.5px;">
                        ${item.title}
                    </h6>
                </div>
                
                <div class="card-body d-flex flex-column py-4 px-3">
                    <div class="mb-3">
                        <small class="text-muted" style="font-size: 0.85rem;">
                            <i class="bi bi-person-circle me-1"></i>User ID: ${item.userId}
                        </small>
                    </div>
                    <div class="mb-4">
                        <small class="text-muted" style="font-size: 0.85rem;">
                            <i class="bi bi-tag me-1"></i>Item ID: ${item.id}
                        </small>
                    </div>
                    
                    <div class="mt-auto pt-3" style="border-top: 1px solid #eee;">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge ${item.completed ? 'bg-success' : 'bg-warning text-dark'} 
                px-3 py-2" style="border-radius: 20px; font-weight: 500;">
                ${item.completed ? '✓ Completed' : '⏳ Pending'}
            </span>
            
            <button class="btn btn-outline-danger btn-sm px-3" 
                onclick="deleteItem(${item.id})"
                style="border-radius: 8px; transition: all 0.3s ease;">
                Delete
            </button>
        </div>

        <div class="d-flex gap-2">
            <button class="btn btn-dark btn-sm flex-fill" 
                onclick="toggleStatus(${item.id})"
                style="border-radius: 8px; font-size: 0.8rem;">
                ${item.completed ? 'Set Pending' : 'Set Done'}
            </button>
            <button class="btn btn-outline-dark btn-sm" onclick="openEditModal(${item.id})"
                style="border-radius: 8px; font-size: 0.8rem;">
                Edit Title
            </button>
        </div>
    </div>
                </div>
            </div>
        `;
        row.appendChild(col);
    });

}
const renderCardsPending = (dataArray) => {
    PendingPage.innerHTML = '<div class="container py-4"><div class="row g-4 justify-content-center"></div></div>';
    const row = PendingPage.querySelector(".row");

    dataArray.forEach(item => {
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-6 col-lg-4";

        col.innerHTML = `
            <div class="card h-100 border-0 shadow-sm hover-card" 
                style="background-color: #fff; border-radius: 12px; overflow: hidden; transition: all 0.3s ease;">
                
                <div class="card-header bg-gradient border-0 py-3" 
                    style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                    <h6 class="card-title  text-capitalize mb-0 fw-bold text-break" 
                        style="font-size: 1rem; letter-spacing: 0.5px;">
                        ${item.title}
                    </h6>
                </div>
                
                <div class="card-body d-flex flex-column py-4 px-3">
                    <div class="mb-3">
                        <small class="text-muted" style="font-size: 0.85rem;">
                            <i class="bi bi-person-circle me-1"></i>User ID: ${item.userId}
                        </small>
                    </div>
                    <div class="mb-4">
                        <small class="text-muted" style="font-size: 0.85rem;">
                            <i class="bi bi-tag me-1"></i>Item ID: ${item.id}
                        </small>
                    </div>
                    
                    <div class="mt-auto pt-3" style="border-top: 1px solid #eee;">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge ${item.completed ? 'bg-success' : 'bg-warning text-dark'} 
                px-3 py-2" style="border-radius: 20px; font-weight: 500;">
                ${item.completed ? '✓ Completed' : '⏳ Pending'}
            </span>
            
            <button class="btn btn-outline-danger btn-sm px-3" 
                onclick="deleteItem(${item.id})"
                style="border-radius: 8px; transition: all 0.3s ease;">
                Delete
            </button>
        </div>

        <div class="d-flex gap-2">
            <button class="btn btn-dark btn-sm flex-fill" 
                onclick="toggleStatus(${item.id})"
                style="border-radius: 8px; font-size: 0.8rem;">
                ${item.completed ? 'Set Pending' : 'Set Done'}
            </button>
            <button class="btn btn-outline-dark btn-sm" onclick="openEditModal(${item.id})"
                style="border-radius: 8px; font-size: 0.8rem;">
                Edit Title
            </button>
        </div>
    </div>
                </div>
            </div>
        `;
        row.appendChild(col);
    });
}

const startApp = async (index = 0) => {
    const data = await getAndStoreData();
    if (index === 0) {
        renderCards(data);
    }
    else if (index === 1) {
        const dataCompleted = data.filter(elem => elem.completed === true); renderCardsCompleted(dataCompleted);
    }
    else if (index === 2) {
        const dataPinding = data.filter(elem => elem.completed === false);
        renderCardsPending(dataPinding);
    } else {
        console.log("no data");
    }
}
const userNameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const loginBtn = document.querySelector("#login-input");

userNameInput.addEventListener("input", () => {
    if (userNameInput.value.length > 0) {
        userNameInput.classList.add("active");
    } else {
        userNameInput.classList.remove("active");
    }
});
passwordInput.addEventListener("input", () => {
    if (passwordInput.value.length > 0) {
        passwordInput.classList.add("active");
    } else {
        passwordInput.classList.remove("active");
    }
});
userNameInput.addEventListener("input", () => {
    if (userNameInput.value.length > 0) {
        userNameInput.classList.add("inputShadow");
    } else {
        userNameInput.classList.remove("inputShadow");
    }
});
passwordInput.addEventListener("input", () => {
    if (passwordInput.value.length > 0) {
        passwordInput.classList.add("inputShadow");
    } else {
        passwordInput.classList.remove("inputShadow");
    }
});
userNameInput.addEventListener("mouseover", () => {
    userNameInput.classList.add("mouseover");

});
userNameInput.addEventListener("mouseout", () => {
    userNameInput.classList.remove("mouseover");
});
passwordInput.addEventListener("mouseover", () => {
    passwordInput.classList.add("mouseover");
});
passwordInput.addEventListener("mouseout", () => {
    passwordInput.classList.remove("mouseover");
});
loginBtn.addEventListener("mouseover", () => {
    loginBtn.classList.add("mouseover");
});
loginBtn.addEventListener("mouseout", () => {
    loginBtn.classList.remove("mouseover");
});

loginBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (userNameInput.value === "admin" && passwordInput.value === "admin") {
        loginPage.style.display = 'none';
        allToDosPage.style.display = 'block';
        header.classList.remove('d-none');
        header.classList.add('d-flex');
        startApp(0);
        console.log("Login successful!");
    } else {
        alert("Invalid username or password.");
    }
});
userNameInput.addEventListener("input", (e) => {
    console.log("Username input:", e.target.value);
});
passwordInput.addEventListener("input", (e) => {
    console.log("Password input:", e.target.value);
});
const handleInputEffects = (input) => {
    input.addEventListener("input", () => {
        const hasValue = input.value.length > 0;
        input.classList.toggle("active", hasValue);
        input.classList.toggle("inputShadow", hasValue);
        console.log(`${input.id} input:`, input.value);
    });

    input.addEventListener("mouseover", () => input.classList.add("mouseover"));
    input.addEventListener("mouseout", () => input.classList.remove("mouseover"));
};
window.onload = () => {
    if (sessionStorage.getItem("isLoggedIn") === "true") {
        loginPage.style.display = 'none';
        allToDosPage.style.display = 'block';
        header.classList.remove('d-none');
        header.classList.add('d-flex');
        startApp(0);
    }
};
handleInputEffects(userNameInput);
handleInputEffects(passwordInput);
handleInputEffects(loginBtn);
// window.addEventListener('scroll', () => {
//     const header = document.querySelector('.header');
//     if (header) {
//         if (window.scrollY > 30) {
//             header.classList.add('scrolled');
//         } else {
//             header.classList.remove('scrolled');
//         }
//     }
// });
startApp()