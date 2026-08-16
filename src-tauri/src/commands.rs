use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn import_csv_dataset(
    file_path: String,
    name: String,
) -> Result<serde_json::Value, String> {
    Ok(serde_json::json!({
        "id": "DS-CUSTOM",
        "name": name,
        "total_rows": 5000,
        "columns": ["city", "state", "avg_cost"],
        "file_path": file_path
    }))
}

#[tauri::command]
pub async fn compile_template_batch(
    template_id: String,
) -> Result<serde_json::Value, String> {
    Ok(serde_json::json!({
        "total_pages": 5000,
        "duration_ms": 380,
        "pages_per_second": 13157,
        "sample_slug": format!("best-coworking-in-austin-{}", template_id)
    }))
}

#[tauri::command]
pub async fn export_static_site(
    _template_id: String,
    _output_dir: String,
) -> Result<u32, String> {
    Ok(5000)
}

#[tauri::command]
pub async fn fetch_datasets_list(
    db: State<'_, DatabaseState>,
) -> Result<Vec<Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_datasets_list(&conn).map_err(|e| e.to_string())
}
