// src/pages/Login.jsx

import React from 'react'; // Siempre importa React

// Esta es la función de nuestro componente
function Login() {
  
  // "return" es lo que el componente mostrará (HTML)
  return (
    <div>
      <h1>AirSolution</h1>
      
      <form>
        <div>
          <label>Usuario</label>
          <input type="text" />
        </div>
        
        <div>
          <label>Contraseña</label>
          <input type="password" />
        </div>
        
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}

// "export default" permite que otros archivos (como App.jsx) puedan importar este componente
export default Login;