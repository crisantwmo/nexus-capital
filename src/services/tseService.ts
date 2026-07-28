export const fetchTSEData = async (cedula: string) => {
  try {
    // Validamos que tenga 9 caracteres antes de gastar recursos en la petición
    if (cedula.length !== 9) return null;

    // API pública de consulta
    const response = await fetch(`https://api.libreapi.com/costa-rica/tse?cedula=${cedula}`);
    
    if (!response.ok) {
      throw new Error("Cédula no encontrada");
    }

    const data = await response.json();
    
    // Retornamos el objeto formateado
    return {
      name: data.nombre,
      lastName: `${data.primer_apellido} ${data.segundo_apellido}`,
      fullName: `${data.nombre} ${data.primer_apellido} ${data.segundo_apellido}`
    };
  } catch (error) {
    console.error("Error consultando el padrón:", error);
    return null;
  }
};