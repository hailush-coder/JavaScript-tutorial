
const todoList = [
   {
   name:'make dinner',dueDate:'2022-12-22'},
    {
      name: 'wash dishes', dueDate:'2022-12-23'
   }
   ];

renderTodoList();

function renderTodoList(){
   let todoListHTML = '';

   todoList.forEach((todoObject,index) => {
      const {name, dueDate} = todoObject;
      
      const html = `
       <div> ${name}</div>
       <div> ${dueDate}</div>
       <button class='delete-todo-button js-delete-event'>Delete</button> 
      `;
      todoListHTML += html;
   })


   document.querySelector('.js-todo-list')
   .innerHTML = todoListHTML;

   document.querySelectorAll('.js-delete-event')
   .forEach((deleteButton,index) => {
      deleteButton.addEventListener('click', () =>{
       console.log(index);
       todoList.splice(index,1);
       renderTodoList();
      })
   })
}
document.querySelector('.js-add-event').addEventListener('click', () =>{
   addTodo();
});

// document,querySelector('js-delete-event').addEventListener('click', () =>{
//    todoList.splice(${index},1);
//    renderTodoList();
// })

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

   }


   