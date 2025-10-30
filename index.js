// const nome = document.querySelectorAll('.nome');
// const snome = document.querySelectorAll('.sobrenome');
// const cpf = document.querySelectorAll('.cpf');
// const usuario = document.querySelectorAll('.users');
// const senha = document.querySelectorAll('.senha');
// const rsenha = document.querySelectorAll('.repetir-senha');
// const btn = document.querySelectorAll('.btn');

class ValidaForms{
    constructor(){
        this.formulario = document.querySelector('.forms');
        this.events();

    }

    events(){
        this.formulario.addEventListener('submit', e => {
            this.handleSubmit(e);
        })
    }
    handleSubmit(e){
        e.preventDefault();
        const checkFields = this.checkFields();
    }
    checkFields(){
        let valid = true;
        

        for(let errorText of this.formulario.querySelectorAll('.error-text')){
            errorText.remove();
        }

        for(let campo of this.formulario.querySelectorAll('.valid')){
            const label = campo.previousElementSibling.innerHTML;
            if( !campo.value ){
                valid = false;
                this.fieldError(campo, `${label} não pode estar em branco`);
            }
            if(campo.classList.contains('cpf')){
                if(!this.validaCpf(campo)){
                    valid = false;
                }
            }
            if(campo.classList.contains('users')){
                if(!this.validaUser(campo)){
                    valid = false;
                }
            }
            if(!this.validaSenha(campo)){
                valid = false
            }
            
        }
    }
    validaSenha(campo){
        const senha = this.formulario.querySelector('.senha');
        const rsenha = this.formulario.querySelector('.repetir-senha');
        if(senha.value !== rsenha.value){
            this.fieldError(campo, 'As senhas devem ser iguais');
            return false;
        }
        if(senha.value.length < 6 || senha.value.length > 12 ){
            this.fieldError(campo, 'A senha deve ter no min 6 e no max 12 caracteres')
            return false;
        }
        return true;
    }


    validaUser(campo){
        const user = campo.value;
        if(user.length > 12 || user.length < 3){
            this.fieldError(campo, 'O usuário deve conter no máximo 12 e no mínimo 3 caracteres');
            return false;
        }
        if(!user.match(/^[a-zA-Z0-9]+$/g)){
            this.fieldError(campo, 'O usuário não pode conter pontos ou carcteres especiais');
            return false;
        }
        return true;
    }

    validaCpf(campo){
        const cpf = new ValidaCpf(campo.value);
        if(!cpf.validar()){
            this.fieldError(campo, 'Cpf inválido');
            return false;
        }
        return true;

    }

    fieldError(campo, msg){
        const div = document.createElement('div');
        div.innerHTML = msg;
        div.classList.add('error-text');
        campo.insertAdjacentElement('afterend', div);

    }


}

const valida = new ValidaForms();