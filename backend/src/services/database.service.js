const pool = require("../config/database");

async function getDatabaseInfo() {
    const query = `
        SELECT
            current_database() AS database_name,
            current_user AS connected_user,
            current_schema() AS current_schema,
            current_setting('server_version') AS server_version
    `;

    const { rows } = await pool.query(query);

    return rows[0];
}

module.exports = { getDatabaseInfo };
