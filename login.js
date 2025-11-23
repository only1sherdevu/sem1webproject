// Store users and inventory in localStorage, mapped by email
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}
function getInventory(email) {
  return JSON.parse(localStorage.getItem('inv_' + email) || '[]');
}
function saveInventory(email, items) {
  localStorage.setItem('inv_' + email, JSON.stringify(items));
}

// Handle tabs
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
loginTab.onclick = () => {
  loginTab.classList.add('active');
  signupTab.classList.remove('active');
  loginForm.style.display = '';
  signupForm.style.display = 'none';
};
signupTab.onclick = () => {
  signupTab.classList.add('active');
  loginTab.classList.remove('active');
  loginForm.style.display = 'none';
  signupForm.style.display = '';
};

loginForm.onsubmit = (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    document.getElementById('loginMsg').textContent = 'Invalid email or password';
    return;
  }
  sessionStorage.setItem('loggedIn', email);
  window.location.href = "inven.html";
};

signupForm.onsubmit = (e) => {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  let users = getUsers();
  if (users.some(u => u.email === email)) {
    document.getElementById('signupMsg').textContent = 'Email already registered';
    return;
  }
  users.push({ name, email, password });
  saveUsers(users);
  saveInventory(email, []);
  document.getElementById('signupMsg').textContent = 'Account created. You may login.';
  signupForm.reset();
};
