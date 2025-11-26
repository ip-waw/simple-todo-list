document.addEventListener("DOMContentLoaded", () => {
  // --- 1. SELEKSI ELEMEN UTAMA ---
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");
  const addBtn = document.getElementById("addBtn");
  const todoTableBody = document.getElementById("todoTableBody");
  const filterSelect = document.getElementById("filterSelect");
  const deleteAllBtn = document.getElementById("deleteAllBtn");
  const emptyMessage = document.getElementById("emptyMessage");

  // --- 2. SELEKSI ELEMEN MODAL ---
  const modalAlert = document.getElementById("modalAlert");
  const btnCloseAlert = document.getElementById("btnCloseAlert");

  const modalConfirm = document.getElementById("modalConfirm");
  const confirmText = document.getElementById("confirmText");
  const btnCancelDelete = document.getElementById("btnCancelDelete");
  const btnConfirmDelete = document.getElementById("btnConfirmDelete");

  // --- 3. VARIABEL STATE ---
  let todos = [];
  let deleteTargetId = null; // Menyimpan ID tugas yang mau dihapus sementara
  let isDeleteAll = false; // Menandai apakah sedang mau "Hapus Semua"

  // --- 4. EVENT LISTENERS ---
  addBtn.addEventListener("click", addTodo);
  filterSelect.addEventListener("change", renderTodos);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", requestDeleteAll);

  // Event Listener Modal Alert (Tutup saat OK diklik)
  btnCloseAlert.addEventListener("click", () => {
    modalAlert.style.display = "none";
  });

  // Event Listener Modal Confirm (Batal)
  btnCancelDelete.addEventListener("click", () => {
    modalConfirm.style.display = "none";
    deleteTargetId = null;
    isDeleteAll = false;
  });

  // Event Listener Modal Confirm (Yakin Hapus)
  btnConfirmDelete.addEventListener("click", executeDelete);

  // --- 5. FUNGSI LOGIKA ---

  function addTodo() {
    const taskValue = taskInput.value.trim();
    const dateValue = dateInput.value;

    // Ganti alert() dengan Modal Custom
    if (taskValue === "" || dateValue === "") {
      modalAlert.style.display = "flex"; // Munculkan modal warning
      return;
    }

    const newTodo = {
      id: Date.now(),
      task: taskValue,
      date: dateValue,
      completed: false,
    };

    todos.push(newTodo);
    taskInput.value = "";
    dateInput.value = "";
    renderTodos();
  }

  // Fungsi Render (Sama seperti sebelumnya)
  function renderTodos() {
    todoTableBody.innerHTML = "";
    const filterValue = filterSelect.value;

    const filteredTodos = todos.filter((todo) => {
      if (filterValue === "completed") return todo.completed;
      if (filterValue === "pending") return !todo.completed;
      return true;
    });

    if (filteredTodos.length === 0) {
      emptyMessage.style.display = "block";
    } else {
      emptyMessage.style.display = "none";
    }

    filteredTodos.forEach((todo) => {
      const row = document.createElement("tr");
      row.innerHTML = `
                <td class="${todo.completed ? "task-completed" : ""}">${
        todo.task
      }</td>
                <td>${todo.date}</td>
                <td class="${
                  todo.completed ? "status-completed" : "status-pending"
                }">
                    ${todo.completed ? "Completed" : "Pending"}
                </td>
                <td>
                    <button class="btn-action-check" onclick="toggleStatus(${
                      todo.id
                    })">
                        ${todo.completed ? "Undo" : "✔"}
                    </button>
                    <button class="btn-action-delete" onclick="requestDeleteSingle(${
                      todo.id
                    })">
                        🗑
                    </button>
                </td>
            `;
      todoTableBody.appendChild(row);
    });
  }

  // --- LOGIKA HAPUS BARU DENGAN MODAL ---

  // 1. User klik tombol tong sampah (Single)
  window.requestDeleteSingle = function (id) {
    deleteTargetId = id; // Simpan ID yang mau dihapus
    isDeleteAll = false; // Ini bukan hapus semua
    confirmText.innerText = "Yakin mau menghapus tugas ini?";
    modalConfirm.style.display = "flex"; // Munculkan modal
  };

  // 2. User klik tombol DELETE ALL
  function requestDeleteAll() {
    if (todos.length === 0) return; // Jangan muncul jika kosong

    isDeleteAll = true; // Tandai ini hapus semua
    deleteTargetId = null;
    confirmText.innerText =
      "Yakin mau menghapus SEMUA tugas? Ini tidak bisa dibatalkan.";
    modalConfirm.style.display = "flex"; // Munculkan modal
  }

  // 3. User klik tombol "Hapus" di dalam Modal
  function executeDelete() {
    if (isDeleteAll) {
      todos = []; // Hapus semua
    } else if (deleteTargetId !== null) {
      todos = todos.filter((todo) => todo.id !== deleteTargetId); // Hapus satu
    }

    renderTodos(); // Update tampilan

    // Reset dan tutup modal
    modalConfirm.style.display = "none";
    deleteTargetId = null;
    isDeleteAll = false;
  }

  // Fungsi Status (Sama seperti sebelumnya)
  window.toggleStatus = function (id) {
    todos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    renderTodos();
  };
});
