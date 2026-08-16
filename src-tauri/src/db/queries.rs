use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_datasets_list(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT id, name, total_rows, column_headers_json FROM datasets ORDER BY created_at DESC"
    )?;

    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let name: String = row.get(1)?;
        let total: i64 = row.get(2)?;
        let cols: String = row.get(3)?;

        let cols_parsed: Value = serde_json::from_str(&cols).unwrap_or(serde_json::json!([]));

        Ok(serde_json::json!({
            "id": id,
            "name": name,
            "total_rows": total,
            "columns": cols_parsed
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}
