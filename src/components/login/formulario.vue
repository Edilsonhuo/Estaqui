<template>
    <div class="login-container">
        <div class="container">
            <div class="content">
                <h2>Faça login no Estáqui</h2>
                <p class="welcome-text">Bem vindo! Por favor insira os dados de acesso.</p>
                
                <div class="form-content">
                    <div class="form-group">
                        <label for="email">Email ou Nome do Usuário</label>
                        <input type="text" id="email" placeholder="example@gmail.com">
                    </div>
                    
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" placeholder="********">
                    </div>
                    
                    <div class="form-options">
                        <div class="remember-me">
                            <input type="checkbox" id="remember" class="checkbox">
                            <label for="remember" class="checkbox-label">Lembre-me</label>
                        </div>
                        <div class="forgot-password">
                            <router-link to="/forgot-password">Esqueceu a password?</router-link>
                        </div>
                    </div>
                    
                    <div class="btn">
                        <button class="login-btn">Login</button>
                    </div>
                    
                    <p class="divider">ou</p>
                    
                    <div class="create-account">
                        <div class="account-option">
                            <router-link to="/register-client">Criar conta como cliente</router-link>
                        </div>
                        <div class="account-option">
                            <router-link to="/register-seller">Criar conta como vendedor</router-link>
                        </div>
                    </div>
                    
                    <div class="back">
                        <router-link to="/">Voltar para casa</router-link>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: "Formulario"
}
</script>

<style scoped>
.login-container {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    padding: 20px;
}

.container {
    width: 100%;
    max-width: 500px;
    display: flex;
    justify-content: center;
}

.content {
    width: 100%;
    padding: 40px 35px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    margin: 20px 0;
}

h2 {
    text-align: center;
    font-size: 2.2rem;
    font-weight: 800;
    color: #2c3e50;
    margin-bottom: 10px;
}

.welcome-text {
    font-size: 1.1rem;
    text-align: center;
    color: #7f8c8d;
    margin-bottom: 40px;
    line-height: 1.5;
}

.form-group {
    margin-bottom: 25px;
    width: 100%;
}

label {
    display: block;
    font-size: 1rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 8px;
}

input[type="text"],
input[type="password"] {
    width: 100%;
    height: 50px;
    padding: 0 15px;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.3s ease;
    box-sizing: border-box;
}

input[type="text"]:focus,
input[type="password"]:focus {
    outline: none;
    border-color: #23ec08;
    box-shadow: 0 0 0 3px rgba(35, 236, 8, 0.1);
}

.form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    flex-wrap: wrap;
    gap: 15px;
}

.remember-me {
    display: flex;
    align-items: center;
    gap: 8px;
}

.checkbox {
    width: 18px;
    height: 18px;
    accent-color: #23ec08;
    cursor: pointer;
}

.checkbox-label {
    font-size: 0.95rem;
    color: #5a6c7d;
    cursor: pointer;
    margin: 0;
    font-weight: 500;
}

.forgot-password a {
    color: #23ec08;
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    transition: color 0.3s ease;
}

.forgot-password a:hover {
    color: #1ec006;
    text-decoration: underline;
}

.btn {
    margin-bottom: 25px;
}

.login-btn {
    width: 100%;
    height: 50px;
    background: #23ec08;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
}

.login-btn:hover {
    background: #1ec006;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(35, 236, 8, 0.3);
}

.login-btn:active {
    transform: translateY(0);
}

.divider {
    text-align: center;
    color: #7f8c8d;
    margin: 25px 0;
    position: relative;
    font-size: 1rem;
}

.divider::before,
.divider::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 45%;
    height: 1px;
    background: #e0e0e0;
}

.divider::before {
    left: 0;
}

.divider::after {
    right: 0;
}

.create-account {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-bottom: 25px;
}

.account-option a {
    display: block;
    text-align: center;
    padding: 12px;
    border: 2px solid #23ec08;
    border-radius: 8px;
    color: #23ec08;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;
}

.account-option a:hover {
    background: #23ec08;
    color: white;
    transform: translateY(-2px);
}

.back {
    text-align: center;
}

.back a {
    color: #7f8c8d;
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.3s ease;
}

.back a:hover {
    color: #23ec08;
    text-decoration: underline;
}

/* Responsividade */
@media (max-width: 768px) {
    .content {
        padding: 30px 25px;
        margin: 10px 0;
    }
    
    h2 {
        font-size: 1.8rem;
    }
    
    .welcome-text {
        font-size: 1rem;
        margin-bottom: 30px;
    }
    
    .form-options {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }
    
    .forgot-password {
        width: 100%;
        text-align: center;
    }
}

@media (max-width: 576px) {
    .login-container {
        padding: 15px;
        background: white;
    }
    
    .content {
        padding: 25px 20px;
        box-shadow: none;
        margin: 0;
    }
    
    h2 {
        font-size: 1.6rem;
    }
    
    .divider::before,
    .divider::after {
        width: 40%;
    }
    
    .create-account {
        gap: 12px;
    }
    
    .account-option a {
        padding: 10px;
        font-size: 0.9rem;
    }
}

@media (max-width: 480px) {
    .content {
        padding: 20px 15px;
    }
    
    h2 {
        font-size: 1.5rem;
    }
    
    input[type="text"],
    input[type="password"] {
        height: 45px;
        font-size: 0.95rem;
    }
    
    .login-btn {
        height: 45px;
        font-size: 1rem;
    }
    
    .divider::before,
    .divider::after {
        width: 35%;
    }
}
</style>