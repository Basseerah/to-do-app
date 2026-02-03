// ==========================================
// STATE MANAGEMENT
// ==========================================
let tasks = [];
let currentFilter = 'all';
let editingTaskId = null;

// ==========================================
// DOM ELEMENTS
// ==========================================
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const errorMessage = document.getElementById('errorMessage');
const emptyState = document.getElementById('emptyState');
const themeToggle = document.getElementById('themeToggle');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const filterTabs = document.querySelectorAll('.filter-tab');

// Stats elements
const totalTasksEl = document.getElementById('totalTasks');
const activeTasksEl = document.getElementById('activeTasks');
const completedTasksEl = document.getElementById('completedTasks');

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    loadThemeFromStorage();
    renderTasks();
    updateStats();
    attachEventListeners();
});

// ==========================================
// EVENT LISTENERS
// ==========================================
function attachEventListeners() {
    // Task form submission
    taskForm.addEventListener('submit', handleAddTask);
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Clear completed tasks
    clearCompletedBtn.addEventListener('click', handleClearCompleted);
    
    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => handleFilterChange(tab.dataset.filter));
    });
}

// ==========================================
// TASK MANAGEMENT
// ==========================================
function handleAddTask(e) {
    e.preventDefault();
    
    const taskText = taskInput.value.trim();
    
    // Validation
    if (!taskText) {
        showError('Please enter a task');
        return;
    }
    
    if (taskText.length < 3) {
        showError('Task must be at least 3 characters long');
        return;
    }
    
    if (taskText.length > 200) {
        showError('Task must be less than 200 characters');
        return;
    }
    
    // Create new task
    const newTask = {
        id: generateId(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    tasks.unshift(newTask); // Add to beginning of array
    saveTasksToStorage();
    renderTasks();
    updateStats();
    
    // Reset form
    taskInput.value = '';
    clearError();
    
    // Add success feedback
    taskInput.placeholder = '✓ Task added successfully!';
    setTimeout(() => {
        taskInput.placeholder = 'What needs to be done today?';
    }, 2000);
}

function handleToggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        task.updatedAt = new Date().toISOString();
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

function handleDeleteTask(id) {
    // Add fade-out animation
    const taskElement = document.querySelector(`[data-task-id="${id}"]`);
    if (taskElement) {
        taskElement.classList.add('fade-out');
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== id);
            saveTasksToStorage();
            renderTasks();
            updateStats();
        }, 300);
    }
}

function handleEditTask(id) {
    editingTaskId = id;
    renderTasks();
}

function handleSaveEdit(id, newText) {
    const trimmedText = newText.trim();
    
    // Validation
    if (!trimmedText) {
        showError('Task cannot be empty');
        return;
    }
    
    if (trimmedText.length < 3) {
        showError('Task must be at least 3 characters long');
        return;
    }
    
    if (trimmedText.length > 200) {
        showError('Task must be less than 200 characters');
        return;
    }
    
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.text = trimmedText;
        task.updatedAt = new Date().toISOString();
        saveTasksToStorage();
        editingTaskId = null;
        renderTasks();
        clearError();
    }
}

function handleCancelEdit() {
    editingTaskId = null;
    clearError();
    renderTasks();
}

function handleClearCompleted() {
    const completedCount = tasks.filter(t => t.completed).length;
    
    if (completedCount === 0) {
        return;
    }
    
    if (confirm(`Are you sure you want to delete ${completedCount} completed task${completedCount > 1 ? 's' : ''}?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasksToStorage();
        renderTasks();
        updateStats();
    }
}

// ==========================================
// FILTERING
// ==========================================
function handleFilterChange(filter) {
    currentFilter = filter;
    
    // Update active tab
    filterTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.filter === filter);
    });
    
    renderTasks();
}

function getFilteredTasks() {
    switch (currentFilter) {
        case 'active':
            return tasks.filter(t => !t.completed);
        case 'completed':
            return tasks.filter(t => t.completed);
        default:
            return tasks;
    }
}

// ==========================================
// RENDERING
// ==========================================
function renderTasks() {
    const filteredTasks = getFilteredTasks();
    
    // Show/hide empty state
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '';
        emptyState.classList.add('show');
        return;
    }
    
    emptyState.classList.remove('show');
    
    taskList.innerHTML = filteredTasks.map(task => createTaskHTML(task)).join('');
    
    // Attach event listeners to task elements
    attachTaskEventListeners();
}

function createTaskHTML(task) {
    const isEditing = editingTaskId === task.id;
    const timestamp = formatTimestamp(task.createdAt);
    
    if (isEditing) {
        return `
            <li class="task-item" data-task-id="${task.id}">
                <div class="task-content">
                    <input 
                        type="text" 
                        class="task-input-edit" 
                        value="${escapeHtml(task.text)}"
                        id="edit-input-${task.id}"
                        maxlength="200"
                    >
                </div>
                <div class="task-actions">
                    <button class="task-btn save-btn" data-action="save" data-id="${task.id}" title="Save">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <button class="task-btn cancel-btn" data-action="cancel" title="Cancel">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </li>
        `;
    }
    
    return `
        <li class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
            <div class="task-checkbox-wrapper">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    data-action="toggle"
                    data-id="${task.id}"
                    id="task-${task.id}"
                >
            </div>
            <div class="task-content">
                <label for="task-${task.id}" class="task-text">${escapeHtml(task.text)}</label>
                <span class="task-timestamp">${timestamp}</span>
            </div>
            <div class="task-actions">
                <button class="task-btn edit-btn" data-action="edit" data-id="${task.id}" title="Edit task">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M18.5 2.50001C18.8978 2.10219 19.4374 1.87869 20 1.87869C20.5626 1.87869 21.1022 2.10219 21.5 2.50001C21.8978 2.89784 22.1213 3.4374 22.1213 4.00001C22.1213 4.56262 21.8978 5.10219 21.5 5.50001L12 15L8 16L9 12L18.5 2.50001Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <button class="task-btn delete-btn" data-action="delete" data-id="${task.id}" title="Delete task">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
        </li>
    `;
}

function attachTaskEventListeners() {
    // Event delegation for task actions
    taskList.addEventListener('click', (e) => {
        const button = e.target.closest('[data-action]');
        if (!button) return;
        
        const action = button.dataset.action;
        const id = button.dataset.id;
        
        switch (action) {
            case 'toggle':
                handleToggleComplete(id);
                break;
            case 'edit':
                handleEditTask(id);
                // Focus the edit input after render
                setTimeout(() => {
                    const editInput = document.getElementById(`edit-input-${id}`);
                    if (editInput) {
                        editInput.focus();
                        editInput.select();
                    }
                }, 0);
                break;
            case 'delete':
                handleDeleteTask(id);
                break;
            case 'save':
                const editInput = document.getElementById(`edit-input-${id}`);
                if (editInput) {
                    handleSaveEdit(id, editInput.value);
                }
                break;
            case 'cancel':
                handleCancelEdit();
                break;
        }
    });
    
    // Handle Enter key in edit mode
    taskList.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.classList.contains('task-input-edit')) {
            const taskItem = e.target.closest('.task-item');
            const id = taskItem.dataset.taskId;
            handleSaveEdit(id, e.target.value);
        }
        
        if (e.key === 'Escape' && e.target.classList.contains('task-input-edit')) {
            handleCancelEdit();
        }
    });
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    
    totalTasksEl.textContent = total;
    activeTasksEl.textContent = active;
    completedTasksEl.textContent = completed;
    
    // Update clear completed button visibility
    clearCompletedBtn.style.opacity = completed > 0 ? '1' : '0.5';
    clearCompletedBtn.style.pointerEvents = completed > 0 ? 'auto' : 'none';
}

// ==========================================
// THEME MANAGEMENT
// ==========================================
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

function loadThemeFromStorage() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// ==========================================
// LOCAL STORAGE
// ==========================================
function saveTasksToStorage() {
    try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
        showError('Failed to save tasks. Storage might be full.');
    }
}

function loadTasksFromStorage() {
    try {
        const savedTasks = localStorage.getItem('tasks');
        if (savedTasks) {
            tasks = JSON.parse(savedTasks);
        }
    } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        tasks = [];
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatTimestamp(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
}

function showError(message) {
    errorMessage.textContent = `⚠ ${message}`;
    errorMessage.style.opacity = '1';
}

function clearError() {
    errorMessage.textContent = '';
    errorMessage.style.opacity = '0';
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus task input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        taskInput.focus();
    }
    
    // Escape to clear input
    if (e.key === 'Escape' && document.activeElement === taskInput) {
        taskInput.value = '';
        taskInput.blur();
    }
});
