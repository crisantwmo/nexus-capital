const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'nexus_admin', // El usuario que creamos en Workbench
    password: 'Magnus20',
    database: 'nexus_capital_system'
});

db.connect(err => {
    if (err) {
        console.error('❌ Error de conexión:', err.message);
        return;
    }
    console.log('✅ BASE DE DATOS CONECTADA');
});