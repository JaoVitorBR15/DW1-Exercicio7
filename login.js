function Entrar() {
 let u=document.getElementById('username').value;
 let p=document.getElementById('password').value;

 if(u==='Inteligente' && p==='1234') 
    window.location.href='menu.html';
 else if(u==='Burro' && p==='1111')
    window.location.href='burro.html';
 else 
    document.getElementById('msg').textContent='Usuário ou senha inválidos';
}