
    (function(){
      const STORAGE_KEY = 'todos-v2';
      const addForm=document.getElementById('addForm');
      const taskInput=document.getElementById('taskInput');
      const dateInput=document.getElementById('dateInput');
      const todoList=document.getElementById('todoList');
      const itemsLeft=document.getElementById('itemsLeft');
      const clearCompleted=document.getElementById('clearCompleted');
      const clearAll=document.getElementById('clearAll');
      const today=document.getElementById('today');
      let todos=load();
      today.textContent=new Date().toLocaleDateString();

      addForm.addEventListener('submit',e=>{
        e.preventDefault();
        const txt=taskInput.value.trim();
        const due=dateInput.value?new Date(dateInput.value).toISOString().split('T')[0]:null;
        if(!txt)return;
        todos.unshift({id:crypto.randomUUID(),text:txt,due,completed:false});
        save();render();taskInput.value='';dateInput.value='';
      });

      clearCompleted.addEventListener('click',()=>{
        todos=todos.filter(t=>!t.completed);save();render();
      });

      clearAll.addEventListener('click',()=>{
        if(confirm('Clear all tasks?')){todos=[];save();render();}
      });

      function render(){
        todoList.innerHTML='';
        if(todos.length===0){todoList.innerHTML='<p>No tasks yet.</p>';return;}
        todos.sort((a,b)=>{
          if(!a.due&&!b.due)return 0;
          if(!a.due)return 1;
          if(!b.due)return -1;
          return new Date(a.due)-new Date(b.due);
        });
        const now=new Date().toISOString().split('T')[0];
        todos.forEach(t=>{
          const li=document.createElement('li');
          li.className='todo'+(t.completed?' completed':'');
          if(t.due && t.due<now && !t.completed){li.classList.add('overdue');}
          li.innerHTML=`<input type='checkbox' ${t.completed?'checked':''}><div class='title'>${t.text}</div>${t.due?`<div class='date'>Due: ${t.due}</div>`:''}<div class='meta'><button>🗑️</button></div>`;
          li.querySelector('input').addEventListener('change',()=>{t.completed=!t.completed;save();render();});
          li.querySelector('button').addEventListener('click',()=>{todos=todos.filter(x=>x.id!==t.id);save();render();});
          todoList.appendChild(li);
        });
        const left=todos.filter(t=>!t.completed).length;
        itemsLeft.textContent=`${left} ${left===1?'item':'items'} left`;
      }

      function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(todos));}
      function load(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||[]}catch(e){return[]}}
      render();
    })();
