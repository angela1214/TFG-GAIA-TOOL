// src/services/axiosInstance.js
import axios from 'axios';

// Crear la instancia de Axios
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000/',  // Base URL de tu API
  headers: {
    'Content-Type': 'application/json',  // Asegúrate de enviar los datos en JSON
  }
});

axiosInstance.interceptors.request.use(
  config => {
    // Obtener el token actualizado de localStorage
    const token = localStorage.getItem('token');
    
    if (token) {
      // Agregar el token al encabezado Authorization
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config; // Continuar con la solicitud
  },
  error => {
    // Manejo de errores (si es necesario)
    return Promise.reject(error);
  }
);

// Exportar la instancia de Axios para usarla en otras partes del código
export default axiosInstance;
