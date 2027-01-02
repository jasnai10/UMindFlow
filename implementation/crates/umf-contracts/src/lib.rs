use serde_json::Value;
use std::{collections::HashMap, sync::LazyLock};

static VALIDATORS: LazyLock<HashMap<String, jsonschema::Validator>> = LazyLock::new(|| {
    let schema: Value = serde_json::from_str(SCHEMA).expect("Esquema integrado inválido");
    let mut map = HashMap::new();
    for op in schema["properties"].as_object().unwrap().keys() {
        for direction in ["request", "response"] {
            map.insert(
                format!("{op}/{direction}"),
                build(op, direction).expect("Referencia inválida"),
            );
        }
    }
    map
});

const SCHEMA: &str = include_str!("../../../contracts/schemas/b00.schema.json");

/// Valida la forma del intercambio. El dominio comprueba identidad y relaciones por separado.
pub fn validate(operation: &str, direction: &str, value: &Value) -> Result<(), String> {
    VALIDATORS
        .get(&format!("{operation}/{direction}"))
        .ok_or("Operación desconocida")?
        .validate(value)
        .map_err(|error| error.to_string())
}
fn build(operation: &str, direction: &str) -> Result<jsonschema::Validator, String> {
    let mut schema: Value = serde_json::from_str(SCHEMA).map_err(|error| error.to_string())?;
    let reference = schema["properties"][operation]["properties"][direction]["$ref"]
        .as_str()
        .ok_or_else(|| "Operación o dirección desconocida".to_owned())?
        .to_owned();
    let root = schema.as_object_mut().ok_or("Esquema inválido")?;
    for key in ["type", "properties", "required", "additionalProperties"] {
        root.remove(key);
    }
    root.insert("$ref".to_owned(), Value::String(reference));
    jsonschema::validator_for(&schema).map_err(|error| error.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn shared_fixtures() {
        let fixtures: Value =
            serde_json::from_str(include_str!("../../../contracts/fixtures/b00.json")).unwrap();
        for case in fixtures.as_array().unwrap() {
            let operation = case["operation"].as_str().unwrap();
            let direction = case["direction"].as_str().unwrap();
            assert_eq!(
                validate(operation, direction, &case["value"]).is_ok(),
                case["valid"].as_bool().unwrap(),
                "{case}"
            );
        }
    }
}
