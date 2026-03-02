const { createApp } = Vue;

    createApp({
      data() {
        return {
          nombre: "",
          email: "",
          password: "",
          mostrar: false
        }
      },
      methods: {
        login() {
          alert(`Nombre: ${this.nombre}\nEmail: ${this.email}`);
        }
      }
    }).mount('#app');