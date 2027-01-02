//! Instrumentos acotados. La regla solo contrasta el campo solicitado.
use serde_json::{Value, json};

struct Instrument {
    key: &'static str,
    title: &'static str,
    prompt: &'static str,
    capability: &'static str,
    label: &'static str,
    criterion: &'static str,
    hint: &'static str,
    solution: &'static str,
    expected: Option<i32>,
}
const TASKS: &[Instrument] = &[
    Instrument {
        key: "potential",
        title: "Diferencia de potencial",
        prompt: "Un campo electrostático uniforme de 4 V/m apunta hacia la derecha. De A a B avanzas 3 m a la derecha. Calcula el valor de V(B) − V(A) en voltios y explica el signo.",
        capability: "Calcular la variación de potencial en un campo uniforme",
        label: "Diferencia en V",
        criterion: "Contrastar el valor numérico con signo, en voltios.",
        hint: "Piensa si el potencial aumenta o disminuye al avanzar con el campo. La longitud está en metros.",
        solution: r"Para un campo constante paralelo al recorrido, \(\Delta V=-\int_A^B \vec E\cdot d\vec l=-4\cdot 3=-12\,\mathrm{V}\). El potencial disminuye al avanzar con el campo.",
        expected: Some(-12),
    },
    Instrument {
        key: "fourier",
        title: "Retardo de una señal · Hz",
        prompt: r"Sea \(X(f)=\int_{-\infty}^{\infty}x(t)e^{-j2\pi ft}\,dt\), con señal integrable y retardo \(t_0>0\). Para \(x(t-t_0)\), deriva el factor \(e^{s\,j2\pi f t_0}\). Escribe el valor de s y explica qué sucede con el módulo.",
        capability: "Identificar el signo del factor de retardo en Hz",
        label: "Valor de s",
        criterion: "Contrastar el coeficiente del exponente con la convención indicada.",
        hint: r"Sustituye \(u=t-t_0\) y despeja t antes de separar la exponencial.",
        solution: r"Con \(t=u+t_0\), el factor independiente de u es \(e^{-j2\pi ft_0}\). Por eso s vale −1. Como el factor tiene módulo uno, el módulo de X no cambia.",
        expected: Some(-1),
    },
    Instrument {
        key: "angular",
        title: "Retardo · frecuencia angular",
        prompt: r"Con \(X(\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}\,dt\) y \(y(t)=x(t-2)\), halla el número k del factor \(e^{j k\omega}\) con el tiempo en segundos. Explica el paso desde Hz.",
        capability: "Expresar la fase de un retardo en frecuencia angular",
        label: "Valor de k en segundos",
        criterion: "Contrastar el coeficiente temporal del exponente.",
        hint: r"Escribe \(\omega=2\pi f\) y sustituye la variable de integración.",
        solution: r"Al escribir \(t=u+2\) resulta \(e^{-j2\omega}X(\omega)\). Así k vale −2. El factor \(2\pi\) ya está incluido en la frecuencia angular.",
        expected: Some(-2),
    },
    Instrument {
        key: "units",
        title: "Conversión de unidades",
        prompt: "Una mesa mide 2,35 m. Expresa su longitud en centímetros y justifica el factor de conversión.",
        capability: "Convertir metros a centímetros",
        label: "Longitud en cm",
        criterion: "Contrastar el número de centímetros de esta longitud.",
        hint: "¿Cuántas unidades pequeñas ocupan una unidad grande? Escribe un cociente que cancele metros.",
        solution: r"\(2{,}35\,\mathrm{m}\cdot 100\,\mathrm{cm}/\mathrm{m}=235\,\mathrm{cm}\).",
        expected: Some(235),
    },
    Instrument {
        key: "explain",
        title: "Explicación propia",
        prompt: "Explica con tus palabras una idea de esta sección. ¿En qué condiciones se aplica? Propón un caso en que deje de servir.",
        capability: "Explicar una idea y precisar sus límites",
        label: "Tu explicación",
        criterion: "Autoevaluación razonada de la idea, sus condiciones y un contraejemplo.",
        hint: "Elige una afirmación. Cambia una condición y pregunta si aún puedes sostener la misma conclusión.",
        solution: "",
        expected: None,
    },
];

impl Instrument {
    fn public(&self) -> Value {
        json!({"template":self.key,"version":"v1","title":self.title,"prompt":self.prompt,
            "capability":self.capability,"answerLabel":self.label,"criterion":self.criterion})
    }
}
pub fn activities() -> Value {
    json!({"activities":TASKS.iter().map(Instrument::public).collect::<Vec<_>>()})
}
pub fn activity(key: &str, question: Option<&str>) -> Option<Value> {
    let mut out = TASKS.iter().find(|t| t.key == key)?.public();
    if let Some(text) = question {
        if key != "explain" || text.trim().is_empty() {
            return None;
        }
        out["prompt"] = json!(text);
    }
    Some(out)
}
fn task(attempt: &Value) -> Option<&'static Instrument> {
    let a = &attempt["activity"];
    TASKS
        .iter()
        .find(|t| a["template"] == t.key && a["version"] == "v1")
}
pub fn support(attempt: &Value, kind: &str) -> Option<&'static str> {
    let t = task(attempt)?;
    match kind {
        "hint" => Some(t.hint),
        "solution" if t.expected.is_some() => Some(t.solution),
        _ => None,
    }
}

// No evaluar código, expresiones, ni números extraídos arbitrariamente de la explicación.
pub(super) fn number(input: &str) -> Option<f64> {
    let text = input.trim().replace('−', "-").replace(',', ".");
    let unsigned = text.strip_prefix(['-', '+']).unwrap_or(&text);
    if unsigned.len() > 14 || !unsigned.chars().all(|c| c == '.' || c.is_ascii_digit()) {
        return None;
    }
    text.parse::<f64>().ok().filter(|x| x.is_finite())
}

pub fn assess(attempt: &Value, criterion: &str, declared: Option<&Value>) -> Option<Value> {
    if attempt["status"] != "submitted" {
        return None;
    }
    let t = task(attempt)?;
    let sign_only = criterion == "sign";
    if sign_only && !matches!(t.key, "potential" | "fourier" | "angular") {
        return None;
    }
    let entries = attempt["entries"].as_array()?;
    let mut aid = "noneRecorded";
    let mut evidence = None;
    for e in entries {
        match e["kind"].as_str()? {
            "hint" if aid != "solution" => aid = "hint",
            "solution" => aid = "solution",
            "response" if criterion == "initial" => {
                if aid == "noneRecorded" {
                    evidence = Some(e)
                }
                break;
            }
            "submitted" => {
                if criterion != "initial" || (evidence.is_none() && aid == "noneRecorded") {
                    evidence = Some(e)
                }
                break;
            }
            _ => {}
        }
    }
    let mut evaluator = "rule";
    let mut result = "insufficientEvidence";
    let mut reason = "No se registró una primera respuesta antes de recibir ayuda.".to_string();
    if let Some(e) = evidence {
        let answer = e["response"]["answer"].as_str()?;
        if let Some(expected) = t.expected {
            if declared.is_some() {
                return None;
            }
            if let Some(value) = number(answer) {
                let matches = if sign_only {
                    value < 0.0
                } else {
                    value == expected as f64
                };
                result = if matches { "supported" } else { "discrepancy" };
                reason = if sign_only {
                    format!(
                        "Con la convención del enunciado se espera un signo negativo. El resultado ({}) {}.",
                        answer.trim(),
                        if matches {
                            "lo conserva"
                        } else {
                            "no lo conserva"
                        }
                    )
                } else {
                    format!(
                        "El valor escrito ({}) {} con el valor de referencia ({expected}). {}",
                        answer.trim(),
                        if matches { "coincide" } else { "no coincide" },
                        t.solution
                    )
                };
            } else {
                reason="No se pudo contrastar el resultado como un número decimal sin unidades. La explicación queda disponible para revisión.".into();
            }
        } else if let Some(review) = declared {
            evaluator = "self";
            result = review["result"].as_str()?;
            reason = review["rationale"].as_str()?.trim().to_string();
            if reason.is_empty() {
                return None;
            }
        } else {
            reason="El texto libre requiere revisión humana. Puedes registrar tu propia valoración con un fundamento.".into();
        }
    } else if declared.is_some() {
        return None;
    }
    let capability = if sign_only {
        "Identificar el signo según la convención del enunciado"
    } else {
        t.capability
    };
    let limits = if sign_only {
        "Solo se contrasta el signo. El valor absoluto y el razonamiento quedan sin evaluar en esta comprobación."
    } else if evaluator == "self" {
        "Es una apreciación del estudiante sobre esta respuesta. No se verificó de forma independiente."
    } else {
        "La regla solo contrasta el resultado solicitado. No evalúa la derivación, la transferencia ni la autonomía. La ayuda externa puede ser desconocida."
    };
    Some(
        json!({"attemptId":attempt["attemptId"],"evidenceId":evidence.map(|e|&e["entryId"]),
        "criterion":criterion,"criterionVersion":"v1","capability":capability,"evaluatorType":evaluator,
        "result":result,"rationale":reason,"limits":limits,"assistance":if evidence.is_some(){aid}else{"unknown"}}),
    )
}
