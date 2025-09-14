document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/tasks')
        .then(response => response.json())
        .then(tasks => {
            const container = document.getElementById('tasks-container');
            if (tasks.length === 0) {
                container.innerHTML = '<p>沒有待辦任務，真是美好的一天！</p>';
                return;
            }

            tasks.forEach(task => {
                const taskElement = document.createElement('div');
                taskElement.className = 'task-item';
                
                // 根據狀態設定卡片的類別
                switch(task.status) {
                    case 'pending':
                        taskElement.classList.add('status-pending');
                        break;
                    case 'in_progress':
                        taskElement.classList.add('status-in-progress');
                        break;
                    case 'done':
                        taskElement.classList.add('status-done');
                        break;
                    default:
                        // 預設樣式
                        break;
                }
                
                const dueAt = task.due_at ? new Date(task.due_at).toLocaleString() : '無到期日';
                
                taskElement.innerHTML = `
                    <h3>任務 #${task.id}: ${task.content}</h3>
                    <p><strong>狀態:</strong> ${task.status}</p>
                    <p><strong>到期時間:</strong> ${dueAt}</p>
                `;
                container.appendChild(taskElement);
            });
        })
        .catch(error => {
            console.error('獲取任務失敗:', error);
            document.getElementById('tasks-container').innerHTML = '<p>載入任務時發生錯誤。</p>';
        });
});
