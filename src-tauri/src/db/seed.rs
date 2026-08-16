use rusqlite::{params, Connection, Result};

pub fn seed_initial_pseo(conn: &Connection) -> Result<()> {
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM datasets", [], |row| row.get(0))?;
    if count == 0 {
        conn.execute(
            "INSERT INTO datasets (id, name, total_rows, column_headers_json) VALUES (?1, ?2, ?3, ?4)",
            params![
                "DS-GLOBAL-COWORK",
                "Global Coworking Spaces Dataset (2026)",
                5000,
                r#"["city", "state", "country", "average_desk_price", "top_space_name", "top_space_rating", "fiber_speed"]"#
            ],
        )?;

        conn.execute(
            "INSERT INTO dataset_rows (dataset_id, row_index, row_data_json) VALUES (?1, ?2, ?3)",
            params![
                "DS-GLOBAL-COWORK",
                1,
                r#"{"city": "Austin", "state": "Texas", "country": "USA", "average_desk_price": "$350/mo", "top_space_name": "Capital Factory", "top_space_rating": "4.9", "fiber_speed": "1 Gbps"}"#
            ],
        )?;

        conn.execute(
            "INSERT INTO dataset_rows (dataset_id, row_index, row_data_json) VALUES (?1, ?2, ?3)",
            params![
                "DS-GLOBAL-COWORK",
                2,
                r#"{"city": "London", "state": "England", "country": "UK", "average_desk_price": "£380/mo", "top_space_name": "Second Home Spitalfields", "top_space_rating": "4.8", "fiber_speed": "2 Gbps"}"#
            ],
        )?;

        conn.execute(
            "INSERT INTO dataset_rows (dataset_id, row_index, row_data_json) VALUES (?1, ?2, ?3)",
            params![
                "DS-GLOBAL-COWORK",
                3,
                r#"{"city": "Tokyo", "state": "Kanto", "country": "Japan", "average_desk_price": "¥38,000/mo", "top_space_name": "WeWork Roppongi Hills", "top_space_rating": "4.9", "fiber_speed": "10 Gbps Nuro"}"#
            ],
        )?;

        conn.execute(
            "INSERT INTO templates (id, dataset_id, template_name, url_slug_pattern, title_pattern, meta_desc_pattern, html_template) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
            params![
                "TMPL-COWORK-01",
                "DS-GLOBAL-COWORK",
                "Best Coworking Spaces in {{ city }}",
                "best-coworking-in-{{ city | lower | replace(' ', '-') }}",
                "Top 10 Best Coworking Spaces in {{ city }}, {{ state }} (2026 Guide)",
                "Looking for the best coworking space in {{ city }}? Compare verified desk prices (avg {{ average_desk_price }}), high-speed {{ fiber_speed }} internet, and reviews.",
                "<article><h1>Best Coworking in {{ city }}</h1></article>"
            ],
        )?;
    }

    Ok(())
}
