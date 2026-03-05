// When loading the page, load from local storage.
const todoList = JSON.parse(localStorage.getItem('todoList')) || [
  {
   name:'make dinner',dueDate:'2022-12-22'
  },
  {
   name: 'wash dishes', dueDate:'2022-12-23'
  }
   ];

renderTodoList();

function renderTodoList(){
   let todoListHTML = '';

   for(let i = 0; i < todoList.length; i++){
      const todoObject = todoList[i];
      //const name = todoObject.name;
      //const dueDate = todoObject.  dueDate;
      //we will write these below in short cut method called - 'Destructuring'
      const {name, dueDate} = todoObject;
      
      const html = `
       <div> ${name}</div>
       <div> ${dueDate}</div>
       <button class='delete-todo-button' onclick="
            todoList.splice(${i},1);
            renderTodoList();
            //Whenever we update the todo list, save in localStorage.
            saveToStorage();
         " >Delete</button> 
      `;
      todoListHTML += html;
   }


   document.querySelector('.js-todo-list')
   .innerHTML = todoListHTML;
}

function addTodo(){
   const inputElement = document.querySelector('.js-name-input');
   const name = inputElement.value;
  
   const dateInputElement = document.querySelector('.js-due-date-input');
   const dueDate = dateInputElement.value;

   //console.log(name);
   todoList.push(
      {name:name,// if the name of a variable and the Value have the same name we can only write once like 'name' only with out writing a value also.
       dueDate:dueDate//dueDate
      }
   );
  

   inputElement.value = '';// this makes the input placeholder empty after we click the add button 
   renderTodoList();

   //whenever we update the todo list,save in localStorage.
   saveToStorage();
  }

  function saveToStorage(){
    localStorage.setItem('todoList', JSON.stringify(todoList));
  }

   


   