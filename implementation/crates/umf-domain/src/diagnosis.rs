//! Contrastes locales. Las elecciones son observaciones y el texto libre pertenece al estudiante.
use serde_json::{Value, json};

fn question(prompt: &str, a: &str, b: &str) -> Value {
    json!({"prompt":prompt,"a":a,"b":b})
}

pub fn instrument(attempt: &Value, assessment: &Value, answer: Option<&str>) -> Option<Value> {
    let task = &attempt["activity"];
    let template = task["template"].as_str()?;
    if assessment["result"] == "supported" {
        return None;
    }
    let mut report = json!({"version":"contrast-v1","revisionId":attempt["revisionId"],
      "evidenceId":assessment["evidenceId"],"observation":assessment["rationale"],
      "hypotheses":[],"questions":[],"foundation":""});
    if assessment["result"] != "discrepancy"
        || assessment["evaluatorType"] != "rule"
        || task["version"] != "v1"
    {
        return Some(report);
    }
    let answer = answer?;
    let (hypotheses, questions, foundation) = match template {
        "fourier" | "angular" => (
            vec![
                "Usaste la convención de Fourier con el signo opuesto.",
                "Al despejar el tiempo, invertiste el desplazamiento.",
                "El signo o el coeficiente cambió al escribir el resultado.",
            ],
            [
                question(
                    "¿Qué signo usaste en el núcleo de la transformada directa?",
                    "Negativo",
                    "Positivo",
                ),
                question(
                    r"Si \(u=t-t_0\), ¿cómo expresas t?",
                    r"\(t=u+t_0\)",
                    r"\(t=u-t_0\)",
                ),
            ],
            r"Para aislar t, suma \(t_0\) a ambos miembros. En \(e^{\pm j\omega(u+t_0)}\), el factor independiente de u conserva el signo de la convención. Cambiar de Hz a rad/s mediante \(\omega=2\pi f\) no invierte ese signo.",
        ),
        "potential" => (
            vec![
                "Calculaste la diferencia en el sentido inverso.",
                "Cambiaste el signo que relaciona campo y potencial.",
                "El signo o el valor cambió al pasar el resultado en limpio.",
            ],
            [
                question(
                    "¿Qué diferencia calculaste en tu intento?",
                    "V(B) − V(A)",
                    "V(A) − V(B)",
                ),
                question(
                    "En otro recorrido paralelo al campo, ¿qué ocurre con el potencial al avanzar a favor del campo?",
                    "Disminuye",
                    "Aumenta",
                ),
            ],
            r"El campo apunta hacia potenciales decrecientes. Para ir de A a B, \(\Delta V=-\int_A^B\vec E\cdot d\vec l\). Intercambiar los extremos cambia el signo.",
        ),
        "units" => (
            vec![
                "Usaste un factor de conversión en sentido inverso.",
                "Al transcribir o calcular desplazaste la coma decimal.",
            ],
            [
                question(
                    "¿Qué igualdad usas para cancelar los metros?",
                    "1 m = 100 cm",
                    "1 cm = 100 m",
                ),
                question(
                    "Si ahora cambias 750 m a kilómetros, ¿qué número obtienes?",
                    "0,75",
                    "750 000",
                ),
            ],
            r"Elige un cociente de magnitudes equivalentes que cancele la unidad de partida. Por ejemplo, \(750\,\mathrm{m}\cdot\frac{1\,\mathrm{km}}{1000\,\mathrm{m}}=0{,}75\,\mathrm{km}\).",
        ),
        _ => return Some(report),
    };
    report["observation"] = json!(format!(
        "Escribiste «{}». El resultado difiere del criterio de esta actividad. La causa sigue abierta.",
        answer.trim()
    ));
    report["hypotheses"] = json!(hypotheses);
    report["questions"] = json!(questions);
    report["foundation"] = json!(foundation);
    Some(report)
}

pub fn contrast(task: &str, answer: &str, input: &Value) -> Value {
    let pair = (input["first"].as_str(), input["second"].as_str());
    let original = super::learning::number(answer);
    let (outcome, reason) = match (task, pair) {
        ("units", (Some("b"), Some("b"))) => (
            "procedure",
            "En ambos pasos se invierte la escala. Conviene revisar cómo se cancelan las unidades.",
        ),
        ("units", (Some("b"), Some("a")) | (Some("a"), Some("b"))) => (
            "inconclusive",
            "Las dos elecciones apuntan en direcciones distintas. No permiten aislar una causa.",
        ),
        ("fourier" | "angular", (Some("b"), Some("a")))
            if original == Some(if task == "fourier" { 1.0 } else { 2.0 }) =>
        {
            (
                "convention",
                "Tu resultado es coherente con el núcleo positivo y el despeje elegido. Retiramos la hipótesis de error de signo. Queda una diferencia de convención con el enunciado.",
            )
        }
        ("potential", (Some("b"), Some("a"))) if original == Some(12.0) => (
            "convention",
            "El valor coincide con el recorrido inverso. Revisa el orden de los extremos antes de atribuirlo al signo de la integral.",
        ),
        ("fourier" | "angular", (Some("a"), Some("b"))) if original.is_some_and(|x| x > 0.0) => (
            "procedure",
            "El despeje elegido invierte el desplazamiento y podría explicar el signo. El coeficiente requiere una comprobación aparte.",
        ),
        ("potential", (Some("a"), Some("b"))) if original.is_some_and(|x| x > 0.0) => (
            "procedure",
            "El aumento que elegiste podría explicar el signo. Revisa la dirección del campo y la variación de potencial.",
        ),
        (_, (Some("a"), Some("a"))) => (
            "slip",
            "Estos pasos son compatibles con el enunciado. Una errata o un cálculo intermedio siguen siendo posibles. El contraste no demuestra qué pasó antes.",
        ),
        _ => (
            "inconclusive",
            "Faltan datos o los pasos no explican por sí solos la diferencia. Conserva las alternativas y vuelve al desarrollo original.",
        ),
    };
    json!({"first":input["first"],"second":input["second"],"consulted":input["consulted"],"helpUsed":input["helpUsed"],"reflection":input["reflection"],"outcome":outcome,"reason":reason})
}
